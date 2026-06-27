<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Flashcard;
use Illuminate\Http\Request;

class FlashcardController extends Controller
{

    public function index(Request $request)
    {
        $validated = $request->validate([
            'subject_id' => 'nullable|integer|exists:subjects,id',
            'level' => 'nullable|in:olevel,alevel',
            'topic_key' => 'nullable|string',
        ]);

        $query = Flashcard::query();

        if (!empty($validated['subject_id'])) {
            $query->where('subject_id', $validated['subject_id']);
        }

        if (!empty($validated['level'])) {
            $query->where('level', $validated['level']);
        }

        if (!empty($validated['topic_key'])) {
            $query->where('topic_key', $validated['topic_key']);
        }

        $flashcards = $query
            ->orderBy('id')
            ->get(['id', 'subject_id', 'level', 'topic_key', 'front_text', 'back_text']);

        return response()->json($flashcards);
    }
}

