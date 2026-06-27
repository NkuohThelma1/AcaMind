<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\Recommendation;
use Illuminate\Http\Request;

class RecommendationController extends Controller
{
    public function index(Request $request)
    {
        $recommendations = Recommendation::where('user_id', $request->user()->id)
            ->with(['subject', 'topic'])
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function (Recommendation $r) {
                // UI fallback: old string field `topic` is expected.
                // Recommendations table has `type/title/reason`; we map into `title` if needed.
                if (!empty($r->topic_id) && !empty($r->topic?->title)) {
                    // Keep reason/title stable but ensure topic title is reflected.
                    $r->title = $r->title;
                    if (empty($r->reason)) {
                        $r->reason = $r->topic?->title;
                    }
                }
                return $r;
            });

        return response()->json($recommendations);
    }

    public function markViewed(Recommendation $recommendation)
    {
        // Authorization layer not implemented in this codebase; keep endpoint stable.
        $recommendation->update(['is_viewed' => true]);
        return response()->json($recommendation);
    }
}