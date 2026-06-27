<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\Quiz;
use App\Models\QuizAttempt;
use App\Services\WeaknessDetectionService;
use Illuminate\Http\Request;

class QuizAttemptController extends Controller
{
    protected $weaknessService;

    public function __construct(WeaknessDetectionService $weaknessService)
    {
        $this->weaknessService = $weaknessService;
    }

    public function start(Quiz $quiz)
    {
        $user = auth()->user();
        $existing = QuizAttempt::where('user_id', $user->id)
            ->where('quiz_id', $quiz->id)
            ->where('status', 'in_progress')
            ->first();

        if ($existing) {
            return response()->json([
                'attempt' => $existing,
                'message' => 'Resuming existing attempt',
            ]);
        }

        $attempt = QuizAttempt::create([
            'user_id' => $user->id,
            'quiz_id' => $quiz->id,
            'score' => 0,
            'total_questions' => $quiz->questions()->count(),
            'correct_answers' => 0,
            'wrong_answers' => 0,
            'unanswered' => $quiz->questions()->count(),
            'time_taken' => 0,
            'status' => 'in_progress',
            'started_at' => now(),
        ]);

        return response()->json([
            'attempt' => $attempt,
            'quiz' => $quiz->load(['questions' => function($query) {
                $query->orderBy('order');
            }]),
        ]);
    }

    public function submit(Request $request, Quiz $quiz)
    {
        $validated = $request->validate([
            'answers' => 'required|array',
            'answers.*' => 'required|string',
            'time_taken' => 'required|integer',
        ]);

        $user = auth()->user();
        $answers = $validated['answers'];
        $questions = $quiz->questions;
        $correct = 0;
        $wrong = 0;
        $unanswered = 0;

        foreach ($questions as $question) {
            if (isset($answers[$question->id])) {
                if ($answers[$question->id] === $question->correct_answer) {
                    $correct++;
                } else {
                    $wrong++;
                }
            } else {
                $unanswered++;
            }
        }

        $total = $questions->count();
        $score = $total > 0 ? round(($correct / $total) * 100) : 0;

        $attempt = QuizAttempt::create([
            'user_id' => $user->id,
            'quiz_id' => $quiz->id,
            'score' => $score,
            'total_questions' => $total,
            'correct_answers' => $correct,
            'wrong_answers' => $wrong,
            'unanswered' => $unanswered,
            'time_taken' => $validated['time_taken'],
            'answers' => $answers,
            'status' => 'completed',
            'started_at' => now()->subSeconds($validated['time_taken']),
            'completed_at' => now(),
        ]);

        $this->weaknessService->analyzeAttempt($attempt);
        $this->weaknessService->generateRecommendations($user);

        return response()->json([
            'attempt' => $attempt,
            'score' => $score,
            'correct' => $correct,
            'wrong' => $wrong,
            'unanswered' => $unanswered,
            'message' => 'Quiz submitted successfully',
        ]);
    }

    public function history(Request $request)
    {
        $attempts = QuizAttempt::where('user_id', $request->user()->id)
            ->with('quiz.subject')
            ->where('status', 'completed')
            ->orderBy('completed_at', 'desc')
            ->get();
        return response()->json($attempts);
    }

    public function show(QuizAttempt $attempt)
    {
        $this->authorize('view', $attempt);
        $attempt->load(['quiz.questions', 'quiz.subject']);
        return response()->json($attempt);
    }
}