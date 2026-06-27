import Card from '@/components/common/Card';
import StudentLayout from '@/components/layout/StudentLayout';
import { ChevronRight, Clock, Filter, PlayCircle, Search, Target, Trophy, Zap } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import api from '@/services/api';

const SESSION_OPTIONS = [5, 15, 25];

const Quizzes = () => {
  const navigate = useNavigate();

  const [quizzes, setQuizzes] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // local state for per-card dropdown
  const [selectedCountByQuizId, setSelectedCountByQuizId] = useState(() => ({}));

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const resp = await api.get('/subjects');
        setSubjects(Array.isArray(resp.data) ? resp.data : []);
      } catch (e) {
        console.error(e);
        setSubjects([]);
      }
    };
    fetchSubjects();
  }, []);

  useEffect(() => {
    const fetchQuizzes = async () => {
      setLoading(true);
      setError('');
      try {
        const resp = await api.get('/quizzes', {
          params: {
            subject_id: selectedSubject !== 'all' ? Number(selectedSubject) : undefined,
            difficulty: selectedDifficulty !== 'all' ? selectedDifficulty : undefined,
          },
        });

        setQuizzes(Array.isArray(resp.data) ? resp.data : []);
      } catch (e) {
        console.error(e);
        setQuizzes([]);
        setError('Failed to load quizzes. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchQuizzes();
  }, [selectedSubject, selectedDifficulty]);

  const filteredQuizzes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return quizzes.filter((quiz) => {
      const matchesSubject = selectedSubject === 'all' || Number(quiz.subjectId) === Number(selectedSubject);
      const matchesDifficulty = selectedDifficulty === 'all' || quiz.difficulty === selectedDifficulty;
      const matchesSearch = !q || (quiz.title ?? '').toLowerCase().includes(q);
      return matchesSubject && matchesDifficulty && matchesSearch;
    });
  }, [quizzes, selectedSubject, selectedDifficulty, searchQuery]);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-secondary-100 text-secondary-700 dark:bg-secondary-900/30 dark:text-secondary-400';
      case 'medium':
        return 'bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-400';
      case 'hard':
        return 'bg-danger-100 text-danger-700 dark:bg-danger-900/30 dark:text-danger-400';
      default:
        return 'bg-dark-100 text-dark-700 dark:bg-dark-800 dark:text-dark-400';
    }
  };

  const getDifficultyIcon = (difficulty) => {
    switch (difficulty) {
      case 'easy':
        return <Zap className="w-4 h-4" />;
      case 'medium':
        return <Target className="w-4 h-4" />;
      case 'hard':
        return <Trophy className="w-4 h-4" />;
      default:
        return <Target className="w-4 h-4" />;
    }
  };

  const getSubjectName = (subjectId) => {
    const found = subjects.find((s) => Number(s.id) === Number(subjectId));
    return found?.name ?? 'Unknown';
  };

  const startQuiz = (quiz) => {
    const selectedCount = selectedCountByQuizId[quiz.id] ?? 15;
    navigate(`/student/quiz/take/${quiz.id}?count=${selectedCount}`);
  };

  return (
    <StudentLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">Quizzes & Assessments</h1>
          <p className="text-dark-500 dark:text-dark-400 mt-2">Test your knowledge and track your progress</p>
        </div>

        <Card padding="normal" className="mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
              <input
                type="text"
                placeholder="Search quizzes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-900 dark:text-dark-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="pl-10 pr-8 py-2 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-900 dark:text-dark-100 focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none"
              >
                <option value="all">All Subjects</option>
                {subjects.map((subject) => (
                  <option key={subject.id} value={subject.id}>
                    {subject.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <Target className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="pl-10 pr-8 py-2 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-900 dark:text-dark-100 focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none"
              >
                <option value="all">All Difficulties</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
          </div>
        </Card>

        {error ? (
          <Card padding="large" className="mb-6 border border-danger-300 bg-danger-50/30 text-danger-900 dark:text-danger-100">
            <div className="font-semibold">{error}</div>
            <div className="text-sm opacity-80 mt-1">Check your connection and try again.</div>
          </Card>
        ) : null}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <Card padding="small" className="text-center">
            <p className="text-2xl font-bold text-primary-600">{quizzes.length}</p>
            <p className="text-xs text-dark-500 dark:text-dark-400">Total Quizzes</p>
          </Card>
          <Card padding="small" className="text-center">
            <p className="text-2xl font-bold text-secondary-600">{quizzes.filter((q) => q.difficulty === 'easy').length}</p>
            <p className="text-xs text-dark-500 dark:text-dark-400">Easy</p>
          </Card>
          <Card padding="small" className="text-center">
            <p className="text-2xl font-bold text-accent-600">{quizzes.filter((q) => q.difficulty === 'medium').length}</p>
            <p className="text-xs text-dark-500 dark:text-dark-400">Medium</p>
          </Card>
          <Card padding="small" className="text-center">
            <p className="text-2xl font-bold text-danger-600">{quizzes.filter((q) => q.difficulty === 'hard').length}</p>
            <p className="text-xs text-dark-500 dark:text-dark-400">Hard</p>
          </Card>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredQuizzes.map((quiz) => {
                const subjectName = getSubjectName(quiz.subjectId);
                const selectedCount = selectedCountByQuizId[quiz.id] ?? 15;

                return (
                  <Card key={quiz.id} hover padding="normal" className="group">
                    <div className="flex flex-col h-full">
                      <div className="flex items-start justify-between mb-4">
                        <div
                          className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getDifficultyColor(
                            quiz.difficulty
                          )}`}
                        >
                          {getDifficultyIcon(quiz.difficulty)}
                          <span className="capitalize">{quiz.difficulty}</span>
                        </div>
                        <span className="text-xs text-dark-500 dark:text-dark-400 bg-dark-100 dark:bg-dark-800 px-2 py-1 rounded-full">
                          {subjectName}
                        </span>
                      </div>

                      <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-2 group-hover:text-primary-600 transition-colors">
                        {quiz.title}
                      </h3>

                      <div className="flex items-center gap-4 mb-4 text-sm text-dark-500 dark:text-dark-400">
                        <span className="flex items-center gap-1">
                          <Target className="w-4 h-4" />
                          {quiz.questions_count ?? quiz.questions ?? 0} questions
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {quiz.duration} min
                        </span>
                      </div>

                      <div className="mt-auto pt-4 border-t border-dark-200 dark:border-dark-700">
                        <div className="flex items-center justify-between gap-3">
                          <div className="min-w-[120px]">
                            <label className="block text-[11px] text-dark-500 dark:text-dark-400 mb-1">Session</label>
                            <select
                              value={selectedCount}
                              onChange={(e) =>
                                setSelectedCountByQuizId((prev) => ({
                                  ...prev,
                                  [quiz.id]: Number(e.target.value),
                                }))
                              }
                              className="w-full pl-3 pr-8 py-2 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-900 dark:text-dark-100 focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none"
                            >
                              {SESSION_OPTIONS.map((n) => (
                                <option key={n} value={n}>
                                  {n}
                                </option>
                              ))}
                            </select>
                          </div>

                          <button
                            type="button"
                            onClick={() => startQuiz(quiz)}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors font-medium text-sm"
                          >
                            <PlayCircle className="w-4 h-4" />
                            <span>Start</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-3 text-xs text-dark-500 dark:text-dark-400">
                          {quiz.attempts !== undefined ? `${quiz.attempts} attempts` : ''}
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            {filteredQuizzes.length === 0 ? (
              <Card padding="large" className="text-center py-12 mt-6">
                <Target className="w-12 h-12 text-dark-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-2">No Quizzes Found</h3>
                <p className="text-dark-500 dark:text-dark-400">Try adjusting your filters or search query.</p>
              </Card>
            ) : null}
          </>
        )}
      </div>
    </StudentLayout>
  );
};

export default Quizzes;

