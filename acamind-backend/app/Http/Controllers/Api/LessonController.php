<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\Lesson;
use App\Models\Subject;
use Illuminate\Http\Request;

class LessonController extends Controller
{
    public function index(Subject $subject)
    {
        $lessons = $subject->lessons()
            ->where('is_active', true)
            ->orderBy('order')
            ->get();
        return response()->json($lessons);
    }

    public function show(Lesson $lesson)
    {
        $lesson->load('subject');
        return response()->json($lesson);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'subject_id' => 'required|exists:subjects,id',
            'title' => 'required|string|max:255',
            'content' => 'nullable|string',
            'video_url' => 'nullable|string|url',
            'file_path' => 'nullable|string',
            'type' => 'required|in:video,text,pdf,audio',
            'duration' => 'nullable|integer',
            'order' => 'nullable|integer',
        ]);
        $lesson = Lesson::create($validated);
        return response()->json($lesson, 201);
    }

    public function update(Request $request, Lesson $lesson)
    {
        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'content' => 'sometimes|string',
            'video_url' => 'sometimes|string|url',
            'file_path' => 'sometimes|string',
            'type' => 'sometimes|in:video,text,pdf,audio',
            'duration' => 'sometimes|integer',
            'order' => 'sometimes|integer',
            'is_active' => 'sometimes|boolean',
        ]);
        $lesson->update($validated);
        return response()->json($lesson);
    }

    public function destroy(Lesson $lesson)
    {
        $lesson->delete();
        return response()->json(['message' => 'Lesson deleted']);
    }

    public function progress(Request $request, Lesson $lesson)
    {
        $validated = $request->validate([
            'progress' => 'required|integer|min:0|max:100',
            'is_completed' => 'sometimes|boolean',
            'time_spent' => 'sometimes|integer',
        ]);

        $progress = $request->user()->lessonProgress()->updateOrCreate(
            ['lesson_id' => $lesson->id],
            [
                'progress' => $validated['progress'],
                'is_completed' => $validated['is_completed'] ?? false,
                'time_spent' => $validated['time_spent'] ?? 0,
                'completed_at' => ($validated['is_completed'] ?? false) ? now() : null,
            ]
        );

        return response()->json($progress);
    }
}