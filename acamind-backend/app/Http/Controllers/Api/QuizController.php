<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Quiz;
use Illuminate\Http\Request;

class QuizController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $userId = $user?->id;

        $query = Quiz::where('is_active', true)
            ->with('subject')
            ->withCount('questions');

        // Content-agnostic engine filters
        if ($request->filled('subject_id')) {
            $query->where('subject_id', $request->integer('subject_id'));
        }

        // Optional: content engine can constrain by topic_id.
        // Frontend can provide topic_id to request a topic-specific quiz pool.
        if ($request->filled('topic_id')) {
            $topicId = $request->integer('topic_id');
            $query->whereHas('questions', function ($q) use ($topicId) {
                $q->where('topic_id', $topicId);
            });
        }


        if ($request->filled('difficulty')) {
            $query->where('difficulty', $request->string('difficulty'));
        }

        $quizzes = $query->get();

        // Align response contract with frontend expectations:
        // - subjectId
        // - questions
        // - attempts (user-specific)
        // - avgScore (user-specific)
        $quizzes->transform(function (Quiz $quiz) use ($userId) {
            $attemptsQuery = $quiz->attempts();

            if ($userId) {
                $attemptsQuery->where('user_id', $userId);
            }

            $attemptCount = (clone $attemptsQuery)->count();
            $avgScore = (clone $attemptsQuery)->avg('score');

            $data = $quiz->toArray();
            $data['subjectId'] = $quiz->subject_id;
            $data['questions'] = $quiz->questions_count;
            $data['attempts'] = (int) $attemptCount;
            $data['avgScore'] = $avgScore !== null ? (int) round((float) $avgScore, 0) : 0;

            return $data;
        });

        return response()->json($quizzes);
    }

    public function show(Quiz $quiz)
    {
        $quiz->load(['subject', 'questions' => function ($query) {
            $query->orderBy('order');
        }]);

        $user = \Illuminate\Support\Facades\Auth::user();
        if ($user && method_exists($user, 'isStudent') && $user->isStudent()) {
            $quiz->questions->each(function ($question) {
                $question->makeHidden(['correct_answer', 'explanation']);
            });
        }

        return response()->json($quiz);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'subject_id' => 'required|exists:subjects,id',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'difficulty' => 'required|in:easy,medium,hard',
            'duration' => 'required|integer|min:1',
            'passing_score' => 'nullable|integer|min:0|max:100',
            'is_adaptive' => 'sometimes|boolean',
        ]);

        $quiz = Quiz::create($validated);
        return response()->json($quiz, 201);
    }

    public function update(Request $request, Quiz $quiz)
    {
        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'sometimes|string',
            'difficulty' => 'sometimes|in:easy,medium,hard',
            'duration' => 'sometimes|integer|min:1',
            'passing_score' => 'sometimes|integer|min:0|max:100',
            'is_active' => 'sometimes|boolean',
            'is_adaptive' => 'sometimes|boolean',
        ]);

        $quiz->update($validated);
        return response()->json($quiz);
    }

    public function destroy(Quiz $quiz)
    {
        $quiz->delete();
        return response()->json(['message' => 'Quiz deleted']);
    }
}

