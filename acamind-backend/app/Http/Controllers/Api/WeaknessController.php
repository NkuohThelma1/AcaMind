<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\WeaknessDetection;
use Illuminate\Http\Request;

class WeaknessController extends Controller
{
    public function index(Request $request)
    {
        $weaknesses = WeaknessDetection::where('user_id', $request->user()->id)
            ->with(['subject', 'topic'])
            ->orderBy('score', 'asc')
            ->get()
            ->map(function (WeaknessDetection $w) {
                // Frontend may still read `topic` (string). Provide a safe fallback.
                if (empty($w->topic)) {
                    $w->topic = $w->topic?->title;
                }
                if (!empty($w->topic_id) && !empty($w->topic?->title)) {
                    $w->topic = $w->topic?->title;
                }
                return $w;
            });

        return response()->json($weaknesses);
    }

    public function show(WeaknessDetection $weakness)
    {
        // Authorization layer not implemented in this codebase; keep endpoint stable.
        $weakness->load(['subject', 'topic']);

        if (!empty($weakness->topic_id) && !empty($weakness->topic?->title)) {
            $weakness->topic = $weakness->topic?->title;
        }

        return response()->json($weakness);
    }
}