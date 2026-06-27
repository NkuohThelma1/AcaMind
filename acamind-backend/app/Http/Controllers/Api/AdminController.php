<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Subject;
use App\Models\Quiz;
use App\Models\Lesson;
use App\Models\Question;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function students(Request $request)
    {
        $query = User::where('role', 'student')
            ->withCount(['quizAttempts', 'lessonProgress'])
            ->with(['quizAttempts' => function($q) {
                $q->where('status', 'completed')->selectRaw('user_id, AVG(score) as avg_score')->groupBy('user_id');
            }]);

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('student_id', 'like', "%{$search}%");
            });
        }

        if ($request->has('status')) {
            $query->where('is_active', $request->status === 'active');
        }

        $students = $query->orderBy('created_at', 'desc')->paginate(20);
        return response()->json($students);
    }

    public function studentDetails(User $user)
    {
        $user->load([
            'quizAttempts.quiz.subject',
            'gceAttempts.gceExam.subject',
            'studyPlans.subject',
            'weaknessDetections.subject',
        ]);
        return response()->json($user);
    }

    public function toggleStudentStatus(User $user)
    {
        $user->update(['is_active' => !$user->is_active]);
        return response()->json([
            'user' => $user,
            'message' => 'Student status updated',
        ]);
    }

    public function createQuestion(Request $request, Quiz $quiz)
    {
        $validated = $request->validate([
            'question' => 'required|string',
            'options' => 'required|array|min:2',
            'options.*.id' => 'required|string',
            'options.*.text' => 'required|string',
            'correct_answer' => 'required|string',
            'explanation' => 'nullable|string',
            'difficulty' => 'required|in:easy,medium,hard',
            'points' => 'nullable|integer|min:1',
            'order' => 'nullable|integer',
        ]);

        $question = Question::create([
            ...$validated,
            'quiz_id' => $quiz->id,
        ]);

        $quiz->update(['total_questions' => $quiz->questions()->count()]);
        return response()->json($question, 201);
    }

    public function updateQuestion(Request $request, Question $question)
    {
        $validated = $request->validate([
            'question' => 'sometimes|string',
            'options' => 'sometimes|array|min:2',
            'options.*.id' => 'required_with:options|string',
            'options.*.text' => 'required_with:options|string',
            'correct_answer' => 'sometimes|string',
            'explanation' => 'sometimes|string',
            'difficulty' => 'sometimes|in:easy,medium,hard',
            'points' => 'sometimes|integer|min:1',
            'order' => 'sometimes|integer',
        ]);

        $question->update($validated);
        return response()->json($question);
    }

    public function deleteQuestion(Question $question)
    {
        $quiz = $question->quiz;
        $question->delete();
        $quiz->update(['total_questions' => $quiz->questions()->count()]);
        return response()->json(['message' => 'Question deleted']);
    }

    public function statistics()
    {
        $stats = [
            'students' => [
                'total' => User::where('role', 'student')->count(),
                'active' => User::where('role', 'student')->where('is_active', true)->count(),
                'new_this_month' => User::where('role', 'student')->whereMonth('created_at', now()->month)->count(),
            ],
            'content' => [
                'subjects' => Subject::count(),
                'lessons' => Lesson::count(),
                'quizzes' => Quiz::count(),
                'questions' => Question::count(),
            ],
            'activity' => [
                'quiz_attempts_this_month' => \App\Models\QuizAttempt::whereMonth('completed_at', now()->month)->count(),
                'gce_attempts_this_month' => \App\Models\GceAttempt::whereMonth('completed_at', now()->month)->count(),
                'avg_score_this_month' => round(\App\Models\QuizAttempt::whereMonth('completed_at', now()->month)->avg('score') ?? 0),
            ],
        ];

        return response()->json($stats);
    }
}