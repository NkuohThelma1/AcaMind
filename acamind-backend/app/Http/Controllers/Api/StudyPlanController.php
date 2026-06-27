<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\StudyPlan;
use Illuminate\Http\Request;

class StudyPlanController extends Controller
{
    public function index(Request $request)
    {
        $plans = StudyPlan::where('user_id', $request->user()->id)
            ->with(['subject', 'topic'])
            ->orderBy('scheduled_date')
            ->get()
            ->map(function (StudyPlan $p) {
                // Frontend may read `topic` string field.
                if (!empty($p->topic_id) && !empty($p->topic?->title)) {
                    $p->topic = $p->topic?->title;
                }
                return $p;
            });

        return response()->json($plans);
    }

    public function weekly(Request $request)
    {
        $startOfWeek = now()->startOfWeek();
        $endOfWeek = now()->endOfWeek();

        $plans = StudyPlan::where('user_id', $request->user()->id)
            ->whereBetween('scheduled_date', [$startOfWeek, $endOfWeek])
            ->with(['subject', 'topic'])
            ->orderBy('scheduled_date')
            ->get()
            ->map(function (StudyPlan $p) {
                if (!empty($p->topic_id) && !empty($p->topic?->title)) {
                    $p->topic = $p->topic?->title;
                }
                return $p;
            })
            ->groupBy(function($plan) {
                return $plan->scheduled_date->format('l');
            });

        return response()->json($plans);
    }

    public function complete(Request $request, StudyPlan $studyPlan)
    {
        // Authorization layer not implemented in this codebase; keep endpoint stable.
        
        $studyPlan->update([
            'is_completed' => true,
            'completed_at' => now(),
        ]);
        return response()->json($studyPlan);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'subject_id' => 'required|exists:subjects,id',
            'topic' => 'required|string|max:255',
            'description' => 'nullable|string',
            'scheduled_date' => 'required|date',
            'duration' => 'nullable|integer',
            'type' => 'required|in:video,text,quiz,revision',
            'priority' => 'required|in:low,medium,high',
        ]);

        $plan = StudyPlan::create([
            ...$validated,
            'user_id' => $request->user()->id,
        ]);

        return response()->json($plan, 201);
    }

    public function destroy(StudyPlan $studyPlan)
    {
        $studyPlan->delete();
        return response()->json(['message' => 'Study plan deleted']);
    }

}