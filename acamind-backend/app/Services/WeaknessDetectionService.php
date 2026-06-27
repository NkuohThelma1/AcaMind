<?php
namespace App\Services;

use App\Models\QuizAttempt;
use App\Models\Recommendation;
use App\Models\StudyPlan;
use App\Models\WeaknessDetection;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;

class WeaknessDetectionService
{
    /**
     * Exponential moving average smoothing factor.
     * - Higher = react faster to recent answers
     * - Lower = smoother long-term trend
     */
    private const EMA_ALPHA = 0.35;

    /**
     * Initial mastery score when no previous weakness record exists.
     */
    private const DEFAULT_MASTERY_SCORE = 50;

    public function analyzeAttempt(QuizAttempt $attempt): void
    {
        $user = $attempt->user;
        $quiz = $attempt->quiz;
        $answers = Arr::wrap($attempt->answers);

        // Keep DB work minimal: compute in memory, then persist in a transaction.
        $questions = $quiz->questions()->get();

        $updatesByTopic = [];

        foreach ($questions as $question) {
            $topicKey = $this->resolveTopicKey($quiz->subject_id, $question);

            // Prefer topic_id when available (engine will persist topic_id and topic score).
            $topicId = $question->topic_id ?? null;

            $submitted = $answers[$question->id] ?? null;

            // Bulletproof evaluation: normalize to strings, trim, case-insensitive.
            $isCorrect = $this->isCorrectAnswer($submitted, $question->correct_answer);

            // Represent correctness as mastery delta.
            // Correct => move score up, Wrong => move score down.
            $current = $this->getCurrentWeaknessScore($user->id, $quiz->subject_id, $topicKey);
            $target = $this->calculateTargetMasteryScore($current, $isCorrect);
            $newScore = $this->applyEma($current, $target);

            if (!isset($updatesByTopic[$topicKey])) {
                $updatesByTopic[$topicKey] = [
                    'topic' => $topicKey,
                    'topic_id' => $topicId,
                    'attempts_delta' => 0,
                    'score' => $newScore,
                    'isCorrectAny' => $isCorrect,
                ];

            } else {
                $updatesByTopic[$topicKey]['attempts_delta'] += 1;
                // If multiple questions share the same topic key, blend again.
                $updatesByTopic[$topicKey]['score'] = $this->applyEma(
                    $updatesByTopic[$topicKey]['score'],
                    $newScore
                );
                $updatesByTopic[$topicKey]['isCorrectAny'] = $updatesByTopic[$topicKey]['isCorrectAny'] || $isCorrect;
            }

            $updatesByTopic[$topicKey]['attempts_delta'] += 1;
        }

        DB::beginTransaction();
        try {
            foreach ($updatesByTopic as $update) {
                $weakness = WeaknessDetection::firstOrNew([
                    'user_id' => $user->id,
                    'subject_id' => $quiz->subject_id,
                    'topic' => $update['topic'],
                    // Keep relational pipeline for Phase 2.
                    'topic_id' => $update['topic_id'] ?? null,
                ]);


                $currentAttempts = (int) ($weakness->attempts_count ?? 0);
                $weakness->attempts_count = $currentAttempts + (int) $update['attempts_delta'];
                $weakness->score = (int) round(max(0, min(100, $update['score'])));

                $this->applyPriorityAndRecommendation($weakness);
                $weakness->save();
            }

            DB::commit();
        } catch (\Throwable $e) {
            DB::rollBack();
            throw $e;
        }
    }

    public function generateRecommendations($user): void
    {
        $weakAreas = WeaknessDetection::where('user_id', $user->id)
            ->where('score', '<', 70)
            ->orderBy('score', 'asc')
            ->take(5)
            ->get();

        foreach ($weakAreas as $weakness) {
            $existing = Recommendation::where('user_id', $user->id)
                ->where('subject_id', $weakness->subject_id)
                ->where('title', 'like', "%{$weakness->topic}%")
                ->where('is_viewed', false)
                ->first();

            if (!$existing) {
                Recommendation::create([
                    'user_id' => $user->id,
                    'subject_id' => $weakness->subject_id,
                    'type' => 'lesson',
                    'title' => "Review: {$weakness->topic}",
                    'reason' => "Your score in {$weakness->topic} is {$weakness->score}%. {$weakness->recommendation}",
                    'reference_id' => null,
                    'is_viewed' => false,
                ]);
            }
        }

        $this->generateStudyPlan($user, $weakAreas);
    }

    private function generateStudyPlan($user, $weakAreas): void
    {
        $nextWeek = now()->addWeek();
        foreach ($weakAreas as $index => $weakness) {
            $scheduledDate = $nextWeek->copy()->addDays($index);

            StudyPlan::firstOrCreate(
                [
                    'user_id' => $user->id,
                    'subject_id' => $weakness->subject_id,
                    'topic' => $weakness->topic,
                    'scheduled_date' => $scheduledDate->format('Y-m-d'),
                ],
                [
                    'description' => "Focus on {$weakness->topic} - Score: {$weakness->score}%",
                    'duration' => 45,
                    'type' => 'revision',
                    'priority' => $weakness->priority,
                    'is_completed' => false,
                ]
            );
        }
    }

    /**
     * Resolve an explicit, structured topic key.
     *
     * IMPORTANT: Your current schema/migrations have only `topic` (string), not `topic_id`.
     * Until you add `topic_id` to questions/weaknesses/study_plans/recommendations migrations,
     * we implement the "engine" behavior using a deterministic topic key based on a structured
     * question attribute if available.
     */
    private function resolveTopicKey(int $subjectId, $question): string
    {

        // If you later add `topic_id` to questions, change this to return that key.
        // For now, prefer a structured, relational field if it exists on the model.
        if (isset($question->topic_id) && $question->topic_id) {
            return 'topic_id:' . (int) $question->topic_id;
        }

        // Fallback: deterministic topic from question's structured text.
        // We do NOT do arbitrary substring parsing; we use a stable hash-like prefix.
        $raw = (string) ($question->question ?? '');
        $raw = trim(strip_tags($raw));
        // Use a stable portion from the start but with no arbitrary "..." parsing.
        // Still not perfect vs real topic_id, but avoids the fragmentation from earlier parsing.
        $prefix = mb_substr($raw, 0, 80);
        return 'qprefix:' . md5($prefix);
    }

    private function isCorrectAnswer($submitted, $correct): bool
    {
        if ($submitted === null) {
            return false;
        }

        $a = strtolower(trim((string) $submitted));
        $b = strtolower(trim((string) $correct));

        // Case-insensitive equality, but keep deterministic.
        return $a === $b;
    }

    private function applyPriorityAndRecommendation(WeaknessDetection $weakness): void
    {
        if ($weakness->score < 50) {
            $weakness->priority = 'high';
            $weakness->recommendation = 'Urgent: Focus on this topic. Review lessons and take practice quizzes.';
        } elseif ($weakness->score < 70) {
            $weakness->priority = 'medium';
            $weakness->recommendation = 'Recommended: Additional practice needed for this topic.';
        } else {
            $weakness->priority = 'low';
            $weakness->recommendation = 'Good progress. Continue with regular practice.';
        }
    }

    private function getCurrentWeaknessScore(int $userId, int $subjectId, string $topicKey): int
    {
        $existing = WeaknessDetection::select('score')
            ->where('user_id', $userId)
            ->where('subject_id', $subjectId)
            ->where('topic', $topicKey)
            ->first();

        return $existing ? (int) ($existing->score ?? self::DEFAULT_MASTERY_SCORE) : self::DEFAULT_MASTERY_SCORE;
    }

    private function calculateTargetMasteryScore(int $current, bool $isCorrect): int
    {
        // Translate correctness into a target mastery improvement.
        // Correct => +10 up to 100
        // Wrong => -15 down to 0
        if ($isCorrect) {
            return min(100, $current + 10);
        }

        return max(0, $current - 15);
    }

    private function applyEma(float $current, float $target): float
    {
        return (self::EMA_ALPHA * $target) + ((1 - self::EMA_ALPHA) * $current);
    }

    /**
     * Topic-level adaptive difficulty.
     *
     * Since the current schema does not expose `topic_id`, we use the same topic-key
     * mechanism as weakness detection.
     */
    public function getAdaptiveDifficulty($user, int $subjectId, ?string $topicKey = null): string
    {
        if ($topicKey) {
            $score = WeaknessDetection::where('user_id', $user->id)
                ->where('subject_id', $subjectId)
                ->where('topic', $topicKey)
                ->value('score');

            if ($score !== null) {
                $score = (int) $score;
                if ($score >= 80) return 'hard';
                if ($score >= 60) return 'medium';
                return 'easy';
            }
        }

        // Subject-level fallback: EMA-like smoothing over completed attempts.
        $avgScore = QuizAttempt::where('user_id', $user->id)
            ->whereHas('quiz', function ($q) use ($subjectId) {
                $q->where('subject_id', $subjectId);
            })
            ->where('status', 'completed')
            ->avg('score') ?? 0;

        if ($avgScore >= 80) return 'hard';
        if ($avgScore >= 60) return 'medium';
        return 'easy';
    }
}

