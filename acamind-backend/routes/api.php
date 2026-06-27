<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\SubjectController;
use App\Http\Controllers\Api\LessonController;
use App\Http\Controllers\Api\QuizController;
use App\Http\Controllers\Api\QuizAttemptController;
use App\Http\Controllers\Api\GceExamController;
use App\Http\Controllers\Api\StudyPlanController;
use App\Http\Controllers\Api\AnalyticsController;
use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\WeaknessController;
use App\Http\Controllers\Api\RecommendationController;
use App\Http\Controllers\Api\FlashcardController;


// Public routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
Route::post('/reset-password', [AuthController::class, 'resetPassword']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);
    Route::put('/profile', [AuthController::class, 'updateProfile']);
    Route::put('/password', [AuthController::class, 'changePassword']);

    // Subjects
    Route::get('/subjects', [SubjectController::class, 'index']);
    Route::get('/subjects/{subject}', [SubjectController::class, 'show']);

    // Lessons
    Route::get('/subjects/{subject}/lessons', [LessonController::class, 'index']);
    Route::get('/lessons/{lesson}', [LessonController::class, 'show']);
    Route::post('/lessons/{lesson}/progress', [LessonController::class, 'progress']);

    // Quizzes
    Route::get('/quizzes', [QuizController::class, 'index']);
    Route::get('/quizzes/{quiz}', [QuizController::class, 'show']);
    Route::post('/quizzes/{quiz}/start', [QuizAttemptController::class, 'start']);
    Route::post('/quizzes/{quiz}/submit', [QuizAttemptController::class, 'submit']);
    Route::get('/quiz-attempts', [QuizAttemptController::class, 'history']);
    Route::get('/quiz-attempts/{attempt}', [QuizAttemptController::class, 'show']);

    // GCE Exams
    Route::get('/gce-exams', [GceExamController::class, 'index']);
    Route::get('/gce-exams/{gceExam}', [GceExamController::class, 'show']);
    Route::post('/gce-exams/{gceExam}/submit', [GceExamController::class, 'submit']);
    Route::get('/gce-attempts', [GceExamController::class, 'history']);

    // Study Plans
    Route::get('/study-plans', [StudyPlanController::class, 'index']);
    Route::get('/study-plans/weekly', [StudyPlanController::class, 'weekly']);
    Route::post('/study-plans', [StudyPlanController::class, 'store']);
    Route::post('/study-plans/{studyPlan}/complete', [StudyPlanController::class, 'complete']);
    Route::delete('/study-plans/{studyPlan}', [StudyPlanController::class, 'destroy']);

    // Flashcards
    Route::get('/flashcards', [FlashcardController::class, 'index']);

    // Weakness Detection

    Route::get('/weaknesses', [WeaknessController::class, 'index']);
    Route::get('/weaknesses/{weakness}', [WeaknessController::class, 'show']);

    // Recommendations
    Route::get('/recommendations', [RecommendationController::class, 'index']);
    Route::post('/recommendations/{recommendation}/viewed', [RecommendationController::class, 'markViewed']);

    // Analytics
    Route::get('/analytics/dashboard', [AnalyticsController::class, 'dashboard']);
    Route::get('/analytics/student/{userId}', [AnalyticsController::class, 'studentReport']);

    // Admin-only routes
    Route::middleware('admin')->group(function () {
        Route::post('/subjects', [SubjectController::class, 'store']);
        Route::put('/subjects/{subject}', [SubjectController::class, 'update']);
        Route::delete('/subjects/{subject}', [SubjectController::class, 'destroy']);

        Route::post('/lessons', [LessonController::class, 'store']);
        Route::put('/lessons/{lesson}', [LessonController::class, 'update']);
        Route::delete('/lessons/{lesson}', [LessonController::class, 'destroy']);

        Route::post('/quizzes', [QuizController::class, 'store']);
        Route::put('/quizzes/{quiz}', [QuizController::class, 'update']);
        Route::delete('/quizzes/{quiz}', [QuizController::class, 'destroy']);

        Route::post('/quizzes/{quiz}/questions', [AdminController::class, 'createQuestion']);
        Route::put('/questions/{question}', [AdminController::class, 'updateQuestion']);
        Route::delete('/questions/{question}', [AdminController::class, 'deleteQuestion']);

        Route::get('/admin/students', [AdminController::class, 'students']);
        Route::get('/admin/students/{user}', [AdminController::class, 'studentDetails']);
        Route::post('/admin/students/{user}/toggle-status', [AdminController::class, 'toggleStudentStatus']);

        Route::get('/admin/analytics', [AnalyticsController::class, 'adminDashboard']);
        Route::get('/admin/statistics', [AdminController::class, 'statistics']);
    });
});