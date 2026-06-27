<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\Subject;
use Illuminate\Http\Request;

class SubjectController extends Controller
{
    public function index()
    {
        $subjects = Subject::where('is_active', true)
            ->withCount(['lessons', 'quizzes'])
            ->get();
        return response()->json($subjects);
    }

    public function show(Subject $subject)
    {
        $subject->load(['lessons' => function($query) {
            $query->where('is_active', true)->orderBy('order');
        }, 'quizzes' => function($query) {
            $query->where('is_active', true);
        }]);
        return response()->json($subject);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:subjects',
            'description' => 'nullable|string',
            'icon' => 'nullable|string',
            'color' => 'nullable|string|max:50',
        ]);
        $subject = Subject::create($validated);
        return response()->json($subject, 201);
    }

    public function update(Request $request, Subject $subject)
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'description' => 'sometimes|string',
            'icon' => 'sometimes|string',
            'color' => 'sometimes|string|max:50',
            'is_active' => 'sometimes|boolean',
        ]);
        $subject->update($validated);
        return response()->json($subject);
    }

    public function destroy(Subject $subject)
    {
        $subject->delete();
        return response()->json(['message' => 'Subject deleted']);
    }
}