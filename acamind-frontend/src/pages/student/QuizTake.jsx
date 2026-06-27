import { Component, useEffect, useMemo, useRef, useState } from 'react';


import { Button } from '@/components/common/Button';
import Card from '@/components/common/Card';
import StudentLayout from '@/components/layout/StudentLayout';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import api from '@/services/api';
import { AlertTriangle, ChevronLeft, ChevronRight, Clock, Loader2 } from 'lucide-react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';

const formatTime = (seconds) => {
  const s = Math.max(0, Number(seconds) || 0);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const toAnswersPayload = (questions, selectedAnswers) => {
  const payload = {};
  (questions || []).forEach((q) => {
    const selected = selectedAnswers?.[q.id];
    if (selected !== undefined && selected !== null) payload[q.id] = String(selected);
  });
  return payload;
};

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }
  static getDerivedStateFromError(err) {
    return { hasError: true, message: err?.message ? String(err.message) : 'UI error' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <StudentLayout>
          <div className="p-4 sm:p-6 lg:p-8">
            <Card padding="large" className="border border-danger-300 bg-danger-50/30 text-danger-900 dark:text-danger-100">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 mt-0.5" />
                <div>
                  <h1 className="text-lg font-semibold">Something went wrong</h1>
                  <p className="text-sm opacity-80 mt-1">{this.state.message}</p>
                </div>
              </div>
              <div className="mt-6">
                <Button variant="outline" fullWidth onClick={() => this.props.onBack}>
                  Back to Quizzes
                </Button>
              </div>
            </Card>
          </div>
        </StudentLayout>
      );
    }
    return this.props.children;
  }
}


const QuizTake = () => {
  useAuth();

  const navigate = useNavigate();
  const { quizId } = useParams();
  const [searchParams] = useSearchParams();

  const count = useMemo(() => {
    const raw = searchParams.get('count');
    const n = raw ? Number(raw) : 15;
    return Number.isFinite(n) && n > 0 ? n : 15;
  }, [searchParams]);

  const { toggleTheme, theme } = useTheme();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({}); // { [questionId]: optionKey }

  const [timeLeft, setTimeLeft] = useState(0);
  const [submittedOnce, setSubmittedOnce] = useState(false);

  const submitOnceRef = useRef(false);

  const activeQuestion = questions[currentQuestionIndex];

  const progressPct = useMemo(() => {
    const total = Math.max(1, questions.length);
    return ((currentQuestionIndex + 1) / total) * 100;
  }, [currentQuestionIndex, questions.length]);

  const startTimeRemainingFromQuiz = (quizPayload) => {
    const durationMinutes = Number(quizPayload?.duration ?? quizPayload?.quiz?.duration ?? 0);
    // Fallback to 15 minutes if no duration exists
    const minutes = Number.isFinite(durationMinutes) && durationMinutes > 0 ? durationMinutes : 15;
    return minutes * 60;
  };

  const fetchStartSet = async () => {
    if (!quizId) return;

    setLoading(true);
    setError('');

    try {
      // REQUIRED: GET /api/quizzes/${id}/start?count=${count}
      // Note: your backend routes currently define POST start. If this differs, keep UX stable by trying POST fallback.
      try {
        const resp = await api.get(`/quizzes/${quizId}/start`, { params: { count } });
        const data = resp.data || {};
        const payloadQuiz = data.quiz ?? data;

        setQuiz(payloadQuiz);
        const q = Array.isArray(payloadQuiz?.questions) ? payloadQuiz.questions : [];
        setQuestions(q);
        setTimeLeft(startTimeRemainingFromQuiz(payloadQuiz));
        setCurrentQuestionIndex(0);
        setSelectedAnswers({});
      } catch {
        // Fallback to POST if server does not support GET
        const resp = await api.post(`/quizzes/${quizId}/start`, null, { params: { count } });

        const data = resp.data || {};
        const payloadQuiz = data.quiz ?? data;

        setQuiz(payloadQuiz);
        const q = Array.isArray(payloadQuiz?.questions) ? payloadQuiz.questions : [];
        setQuestions(q);
        setTimeLeft(startTimeRemainingFromQuiz(payloadQuiz));
        setCurrentQuestionIndex(0);
        setSelectedAnswers({});
      }
    } catch (e) {
      console.error(e);
      setError('Failed to load quiz. Please try again.');
      setQuiz(null);
      setQuestions([]);
    } finally {
      setLoading(false);
    }
  };

  const submitQuiz = async () => {
    if (!quizId || !quiz) return;
    if (submitOnceRef.current) return;
    submitOnceRef.current = true;
    setSubmitting(true);

    try {
      // REQUIRED: POST /api/quizzes/${id}/submit
      // Payload body includes formatted answers payload.
      const durationSeconds = Number(quiz?.duration ?? 0) * 60;
      const timeTakenSeconds = Math.max(0, Math.round(durationSeconds - timeLeft));


      const payload = {
        answers: toAnswersPayload(questions, selectedAnswers),
        time_taken: timeTakenSeconds,
      };

      const resp = await api.post(`/quizzes/${quizId}/submit`, payload);
      const data = resp.data || {};

      const submissionId = data?.attempt?.id || data?.submissionId || data?.attempt_id || null;
      navigate(`/student/results/${submissionId || quizId}`);
    } catch (e) {
      console.error(e);
      // If submission fails, allow retry but stop timer auto-submit loop.
      setSubmittedOnce(false);
      submitOnceRef.current = false;
      setError('Submission failed. Please try again.');
      setSubmitting(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      await fetchStartSet();
      // no-op if unmounted
      if (cancelled) return;
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quizId, count]);

  // Countdown timer
  useEffect(() => {
    if (loading) return;
    if (!quiz || questions.length === 0) return;
    if (submittedOnce) return;

    if (timeLeft <= 0) {
      // Strictly automatic submission when timer hits 0.
      queueMicrotask(() => submitQuiz());
      return;
    }


    const t = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) return 0;
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(t);
  }, [loading, quiz, questions.length, submittedOnce, timeLeft, submitQuiz]);

  const isLast = currentQuestionIndex >= questions.length - 1;

  return (
    <ErrorBoundary onBack={() => navigate('/quizzes')}>
      <StudentLayout>
        <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
          <header className="bg-white dark:bg-dark-900 border-b border-dark-200 dark:border-dark-800 sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => navigate('/quizzes')}
                    className="p-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-800"
                    type="button"
                  >
                    <ChevronLeft className="w-5 h-5 text-dark-600 dark:text-dark-400" />
                  </button>

                  <span className="font-semibold text-dark-900 dark:text-dark-100 truncate max-w-[200px] sm:max-w-md">
                    {quiz?.title || 'Quiz'}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-dark-100 dark:bg-dark-800 text-dark-700 dark:text-dark-300">
                    <Clock className="w-4 h-4" />
                    <span className="font-mono font-bold text-sm">{formatTime(timeLeft)}</span>
                  </div>

                  <button
                    onClick={toggleTheme}
                    className="p-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-800 hidden sm:block"
                    type="button"
                    aria-label="Toggle theme"
                  >
                    <span className="text-sm font-semibold">{theme === 'dark' ? 'Dark' : 'Light'}</span>
                  </button>
                </div>
              </div>

              <div className="w-full bg-dark-200 dark:bg-dark-700 h-1">
                <div
                  className="bg-primary-600 h-1 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </header>

          <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
                <div className="mt-4 text-sm text-dark-500 dark:text-dark-400">Loading quiz…</div>
              </div>
            ) : error ? (
              <Card padding="large" className="border border-danger-300 bg-danger-50/30 text-danger-900 dark:text-danger-100">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 mt-0.5" />
                  <div>
                    <h1 className="text-lg font-semibold">Quiz Error</h1>
                    <p className="text-sm opacity-80 mt-1">{error}</p>
                  </div>
                </div>
                <div className="mt-6">
                  <Button variant="outline" fullWidth onClick={fetchStartSet} disabled={submitting}>
                    Retry
                  </Button>
                </div>
              </Card>
            ) : !quiz || questions.length === 0 ? (
              <Card padding="large" className="text-center">
                <p className="text-dark-500 dark:text-dark-400">No questions returned. This may be a content engine issue.</p>
                <div className="mt-6">
                  <Button variant="outline" fullWidth onClick={() => navigate('/quizzes')}>Back to Quizzes</Button>
                </div>
              </Card>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3">
                  <Card padding="large">
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-sm font-medium text-dark-500 dark:text-dark-400">
                        Question {currentQuestionIndex + 1} of {questions.length}
                      </span>

                      <span className="text-xs px-2 py-1 rounded-lg bg-dark-100 dark:bg-dark-800 text-dark-700 dark:text-dark-300">
                        {quiz?.difficulty ? `Difficulty: ${quiz.difficulty}` : ''}
                      </span>
                    </div>

                    <h2 className="text-xl font-semibold text-dark-900 dark:text-dark-100 mb-6">
                      {activeQuestion?.question || 'Question unavailable'}
                    </h2>

                    <div className="space-y-3">
                      {(activeQuestion?.options || []).map((option) => {
                        const selected = selectedAnswers?.[activeQuestion.id] === option.id;
                        return (
                          <button
                            key={String(option.id)}
                            type="button"
                            onClick={() => {
                              setSelectedAnswers((prev) => ({
                                ...prev,
                                [activeQuestion.id]: option.id,
                              }));
                            }}
                            className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                              selected
                                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 dark:border-primary-400'
                                : 'border-dark-200 dark:border-dark-700 hover:border-primary-300 dark:hover:border-primary-600 hover:bg-dark-50 dark:hover:bg-dark-800/50'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-bold transition-colors ${
                                  selected
                                    ? 'border-primary-500 bg-primary-500 text-white'
                                    : 'border-dark-300 dark:border-dark-600 text-dark-500 dark:text-dark-400'
                                }`}
                              >
                                {String(option.id).toUpperCase()}
                              </div>
                              <div className={`text-base ${selected ? 'text-primary-700 dark:text-primary-300 font-medium' : 'text-dark-700 dark:text-dark-300'}`}>
                                {option.text}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between mt-8 pt-6 border-t border-dark-200 dark:border-dark-700">
                      <Button
                        variant="outline"
                        onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
                        disabled={currentQuestionIndex === 0 || submitting}
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Previous
                      </Button>

                      {isLast ? (
                        <Button
                          variant="primary"
                          onClick={() => {
                            setSubmittedOnce(true);
                            submitQuiz();
                          }}
                          disabled={submitting}
                        >
                          {submitting ? (
                            <span className="inline-flex items-center gap-2">
                              <Loader2 className="w-4 h-4 animate-spin" /> Submitting…
                            </span>
                          ) : (
                            'Submit Quiz'
                          )}
                        </Button>
                      ) : (
                        <Button
                          variant="primary"
                          onClick={() => setCurrentQuestionIndex((prev) => Math.min(questions.length - 1, prev + 1))}
                          disabled={submitting}
                        >
                          Next
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </Card>
                </div>

                <div className="lg:col-span-1">
                  <Card padding="normal" className="sticky top-24">
                    <h3 className="font-semibold text-dark-900 dark:text-dark-100 mb-4 text-sm">Navigator</h3>

                    <div className="grid grid-cols-5 gap-2">
                      {questions.map((q, idx) => {
                        const answered = selectedAnswers?.[q.id] !== undefined;
                        const isCurrent = idx === currentQuestionIndex;
                        return (
                          <button
                            key={q.id}
                            type="button"
                            onClick={() => setCurrentQuestionIndex(idx)}
                            className={`w-10 h-10 rounded-lg text-sm font-bold transition-all ${
                              isCurrent
                                ? 'bg-primary-600 text-white ring-2 ring-primary-300'
                                : answered
                                ? 'bg-secondary-100 text-secondary-700 dark:bg-secondary-900/30 dark:text-secondary-400'
                                : 'bg-dark-100 text-dark-600 dark:bg-dark-800 dark:text-dark-400 hover:bg-dark-200'
                            }`}
                          >
                            {idx + 1}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-4 pt-4 border-t border-dark-200 dark:border-dark-700">
                      <div className="text-sm text-dark-600 dark:text-dark-400 mb-1">
                        {Object.keys(selectedAnswers).length} of {questions.length} answered
                      </div>
                      <div className="text-xs text-dark-500 dark:text-dark-400">
                        Timer auto-submits when it hits 0.
                      </div>

                      <div className="mt-4">
                        <Button
                          variant="danger"
                          size="sm"
                          fullWidth
                          disabled={submitting}
                          onClick={() => {
                            setSubmittedOnce(true);
                            submitQuiz();
                          }}
                        >
                          {submitting ? (
                            <span className="inline-flex items-center gap-2">
                              <Loader2 className="w-4 h-4 animate-spin" /> Submitting…
                            </span>
                          ) : (
                            'Submit Now'
                          )}
                        </Button>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            )}
          </main>
        </div>
      </StudentLayout>
    </ErrorBoundary>
  );
};

export default QuizTake;


