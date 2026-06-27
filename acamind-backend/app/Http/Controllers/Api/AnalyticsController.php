<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\QuizAttempt;
use App\Models\GceAttempt;
use App\Models\WeaknessDetection;
use App\Models\Recommendation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AnalyticsController extends Controller
{
    public function dashboard(Request $request)
    {
        $user = $request->user();

        $stats = [
            'total_quizzes' => QuizAttempt::where('user_id', $user->id)->where('status', 'completed')->count(),
            'average_score' => round(QuizAttempt::where('user_id', $user->id)->where('status', 'completed')->avg('score') ?? 0),
            'total_gce_attempts' => GceAttempt::where('user_id', $user->id)->count(),
            'study_hours' => round(QuizAttempt::where('user_id', $user->id)->sum('time_taken') / 3600, 1),
        ];

        $subjectPerformance = QuizAttempt::where('user_id', $user->id)
            ->where('status', 'completed')
            ->join('quizzes', 'quiz_attempts.quiz_id', '=', 'quizzes.id')
            ->join('subjects', 'quizzes.subject_id', '=', 'subjects.id')
            ->select('subjects.name as subject', DB::raw('AVG(quiz_attempts.score) as avg_score'), DB::raw('COUNT(*) as quizzes_taken'))
            ->groupBy('subjects.id', 'subjects.name')
            ->get();

        $monthlyProgress = QuizAttempt::where('user_id', $user->id)
            ->where('status', 'completed')
            ->select(
                DB::raw('DATE_FORMAT(completed_at, "%Y-%m") as month'),
                DB::raw('AVG(score) as avg_score'),
                DB::raw('COUNT(*) as quizzes')
            )
            ->groupBy('month')
            ->orderBy('month')
            ->get();

        $weakAreas = WeaknessDetection::where('user_id', $user->id)
            ->with('subject')
            ->orderBy('score', 'asc')
            ->take(5)
            ->get();

        $recommendations = Recommendation::where('user_id', $user->id)
            ->with('subject')
            ->where('is_viewed', false)
            ->orderBy('created_at', 'desc')
            ->take(5)
            ->get();

        return response()->json([
            'stats' => $stats,
            'subject_performance' => $subjectPerformance,
            'monthly_progress' => $monthlyProgress,
            'weak_areas' => $weakAreas,
            'recommendations' => $recommendations,
        ]);
    }

    public function adminDashboard(Request $request)
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $stats = [
            'total_students' => \App\Models\User::where('role', 'student')->count(),
            'active_students' => \App\Models\User::where('role', 'student')->where('is_active', true)->count(),
            'total_quizzes' => \App\Models\Quiz::count(),
            'total_quiz_attempts' => QuizAttempt::where('status', 'completed')->count(),
            'total_subjects' => \App\Models\Subject::count(),
            'total_lessons' => \App\Models\Lesson::count(),
        ];

        $topStudents = QuizAttempt::where('status', 'completed')
            ->select('user_id', DB::raw('AVG(score) as avg_score'), DB::raw('COUNT(*) as quizzes_taken'))
            ->groupBy('user_id')
            ->orderBy('avg_score', 'desc')
            ->take(10)
            ->with('user')
            ->get();

        $recentActivity = QuizAttempt::where('status', 'completed')
            ->with(['user', 'quiz'])
            ->orderBy('completed_at', 'desc')
            ->take(10)
            ->get();

        return response()->json([
            'stats' => $stats,
            'top_students' => $topStudents,
            'recent_activity' => $recentActivity,
        ]);
    }

    public function studentReport(Request $request, $userId)
    {
        if (!$request->user()->isAdmin() && $request->user()->id != $userId) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $user = \App\Models\User::findOrFail($userId);

        $report = [
            'student' => $user,
            'quiz_stats' => [
                'total_attempts' => QuizAttempt::where('user_id', $userId)->where('status', 'completed')->count(),
                'average_score' => round(QuizAttempt::where('user_id', $userId)->where('status', 'completed')->avg('score') ?? 0),
                'highest_score' => QuizAttempt::where('user_id', $userId)->where('status', 'completed')->max('score') ?? 0,
                'lowest_score' => QuizAttempt::where('user_id', $userId)->where('status', 'completed')->min('score') ?? 0,
            ],
            'subject_breakdown' => QuizAttempt::where('user_id', $userId)
                ->where('status', 'completed')
                ->join('quizzes', 'quiz_attempts.quiz_id', '=', 'quizzes.id')
                ->join('subjects', 'quizzes.subject_id', '=', 'subjects.id')
                ->select('subjects.name', DB::raw('AVG(quiz_attempts.score) as avg_score'), DB::raw('COUNT(*) as attempts'))
                ->groupBy('subjects.id', 'subjects.name')
                ->get(),
            'weak_areas' => WeaknessDetection::where('user_id', $userId)->with('subject')->get(),
            'recent_attempts' => QuizAttempt::where('user_id', $userId)
                ->where('status', 'completed')
                ->with('quiz.subject')
                ->orderBy('completed_at', 'desc')
                ->take(10)
                ->get(),
        ];

        return response()->json($report);
    }
}