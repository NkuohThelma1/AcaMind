<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\GceExam;
use App\Models\GceAttempt;
use Illuminate\Http\Request;

class GceExamController extends Controller
{
    public function index()
    {
        $exams = GceExam::where('is_active', true)
            ->with('subject')
            ->get();
        return response()->json($exams);
    }

    public function show(GceExam $gceExam)
    {
        $gceExam->load(['subject', 'questions' => function($query) {
            $query->orderBy('order');
        }]);

        if (auth()->user()->isStudent()) {
            $gceExam->questions->each(function($question) {
                $question->makeHidden(['correct_answer', 'explanation']);
            });
        }

        return response()->json($gceExam);
    }

    public function submit(Request $request, GceExam $gceExam)
    {
        $validated = $request->validate([
            'answers' => 'required|array',
            'answers.*' => 'required|string',
            'time_taken' => 'required|integer',
        ]);

        $user = auth()->user();
        $answers = $validated['answers'];
        $questions = $gceExam->questions;
        $correct = 0;
        $total = $questions->count();

        foreach ($questions as $question) {
            if (isset($answers[$question->id]) && $answers[$question->id] === $question->correct_answer) {
                $correct++;
            }
        }

        $score = $total > 0 ? round(($correct / $total) * 100) : 0;
        $grade = $this->calculateGrade($score);

        $attempt = GceAttempt::create([
            'user_id' => $user->id,
            'gce_exam_id' => $gceExam->id,
            'score' => $score,
            'predicted_grade' => $grade,
            'total_questions' => $total,
            'correct_answers' => $correct,
            'time_taken' => $validated['time_taken'],
            'answers' => $answers,
            'started_at' => now()->subSeconds($validated['time_taken']),
            'completed_at' => now(),
        ]);

        return response()->json([
            'attempt' => $attempt,
            'score' => $score,
            'predicted_grade' => $grade,
            'correct' => $correct,
            'total' => $total,
        ]);
    }

    public function history(Request $request)
    {
        $attempts = GceAttempt::where('user_id', $request->user()->id)
            ->with('gceExam.subject')
            ->orderBy('completed_at', 'desc')
            ->get();
        return response()->json($attempts);
    }

    private function calculateGrade($score)
    {
        if ($score >= 80) return 'A';
        if ($score >= 70) return 'B';
        if ($score >= 60) return 'C';
        if ($score >= 50) return 'D';
        if ($score >= 40) return 'E';
        return 'F';
    }
}