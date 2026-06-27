import Card from '@/components/common/Card';
import StudentLayout from '@/components/layout/StudentLayout';
import api from '@/services/api';
import { SUBJECTS } from '@/utils/constants';
import {
  Award,
  Calendar,
  ChevronRight,
  Clock,
  Download,
  Eye,
  Filter,
  Target,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const getGradeColor = (grade) => {
  switch (grade) {
    case 'A':
      return 'text-secondary-600 bg-secondary-100 dark:bg-secondary-900/30 dark:text-secondary-400';
    case 'B':
      return 'text-primary-600 bg-primary-100 dark:bg-primary-900/30 dark:text-primary-400';
    case 'C':
      return 'text-accent-600 bg-accent-100 dark:bg-accent-900/30 dark:text-accent-400';
    case 'D':
      return 'text-dark-600 bg-dark-100 dark:bg-dark-800 dark:text-dark-400';
    case 'E':
    case 'F':
      return 'text-danger-600 bg-danger-100 dark:bg-danger-900/30 dark:text-danger-400';
    default:
      return 'text-dark-600 bg-dark-100 dark:bg-dark-800 dark:text-dark-400';
  }
};

const getScoreColor = (score) => {
  if (score >= 80) return 'text-secondary-600';
  if (score >= 60) return 'text-primary-600';
  if (score >= 50) return 'text-accent-600';
  return 'text-danger-600';
};

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs}s`;
};

const Results = () => {
  const navigate = useNavigate();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      try {
        const resp = await api.get('/quiz-attempts');
        // Controller may return raw list or wrapped {data:[]}; normalize.
        const list = resp.data?.data ?? resp.data ?? [];
        setResults(Array.isArray(list) ? list : []);
      } catch (e) {
        console.error(e);
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []);

  const normalizedResults = useMemo(() => {
    // Backend fields in your current controllers might differ.
    // Normalize common names into what this UI expects.
    return results.map((r, idx) => ({
      id: r.id ?? idx,
      quizId: r.quiz_id ?? r.quizId,
      quizTitle: r.quiz_title ?? r.quizTitle,
      subjectId: r.subject_id ?? r.subjectId ?? r.subject,
      score: r.score ?? 0,
      correct: r.correct_answers ?? r.correct ?? 0,
      wrong: r.wrong_answers ?? r.wrong ?? 0,
      unanswered: r.unanswered ?? 0,
      totalQuestions: r.total_questions ?? r.totalQuestions ?? r.total ?? r.questions_count,
      duration: r.duration ?? r.quiz_duration ?? r.duration_minutes,
      timeTaken: r.time_taken ?? r.timeTaken ?? 0,
      date: r.completed_at ?? r.date,
      grade: r.grade ?? r.letter_grade,
      difficulty: r.difficulty ?? r.quiz_difficulty,
    }));
  }, [results]);

  const filteredResults = useMemo(() => {
    return normalizedResults
      .filter((r) => selectedSubject === 'all' || String(r.subjectId) === String(selectedSubject))
      .sort((a, b) => {
        if (sortBy === 'date') return new Date(b.date ?? 0) - new Date(a.date ?? 0);
        if (sortBy === 'score') return (b.score ?? 0) - (a.score ?? 0);
        if (sortBy === 'subject') return String(a.subjectId ?? '').localeCompare(String(b.subjectId ?? ''));
        return 0;
      });
  }, [normalizedResults, selectedSubject, sortBy]);

  const overallStats = useMemo(() => {
    const safe = filteredResults;
    const totalQuizzes = safe.length;
    const averageScore =
      totalQuizzes > 0
        ? Math.round(safe.reduce((sum, r) => sum + (r.score ?? 0), 0) / totalQuizzes)
        : 0;
    const highestScore = totalQuizzes > 0 ? Math.max(...safe.map((r) => r.score ?? 0)) : 0;
    const totalTime = safe.reduce((sum, r) => sum + (r.timeTaken ?? 0), 0);
    return { totalQuizzes, averageScore, highestScore, totalTime };
  }, [filteredResults]);

  return (
    <StudentLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">My Results</h1>
          <p className="text-dark-500 dark:text-dark-400 mt-2">Track your quiz performance and progress</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <Card padding="normal" className="text-center">
            <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-2">
              <Target className="w-5 h-5 text-primary-600" />
            </div>
            <p className="text-2xl font-bold text-dark-900 dark:text-dark-100">{overallStats.totalQuizzes}</p>
            <p className="text-xs text-dark-500 dark:text-dark-400">Total Quizzes</p>
          </Card>
          <Card padding="normal" className="text-center">
            <div className="w-10 h-10 bg-secondary-100 dark:bg-secondary-900/30 rounded-full flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="w-5 h-5 text-secondary-600" />
            </div>
            <p className="text-2xl font-bold text-dark-900 dark:text-dark-100">{overallStats.averageScore}%</p>
            <p className="text-xs text-dark-500 dark:text-dark-400">Average Score</p>
          </Card>
          <Card padding="normal" className="text-center">
            <div className="w-10 h-10 bg-accent-100 dark:bg-accent-900/30 rounded-full flex items-center justify-center mx-auto mb-2">
              <Trophy className="w-5 h-5 text-accent-600" />
            </div>
            <p className="text-2xl font-bold text-dark-900 dark:text-dark-100">{overallStats.highestScore}%</p>
            <p className="text-xs text-dark-500 dark:text-dark-400">Highest Score</p>
          </Card>
          <Card padding="normal" className="text-center">
            <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-2">
              <Clock className="w-5 h-5 text-primary-600" />
            </div>
            <p className="text-2xl font-bold text-dark-900 dark:text-dark-100">{Math.round((overallStats.totalTime ?? 0) / 60)}m</p>
            <p className="text-xs text-dark-500 dark:text-dark-400">Total Time</p>
          </Card>
        </div>

        <Card padding="normal" className="mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full pl-10 pr-8 py-2 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-900 dark:text-dark-100 focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none"
              >
                <option value="all">All Subjects</option>
                {SUBJECTS.map((subject) => (
                  <option key={subject.id} value={subject.id}>
                    {subject.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="relative flex-1">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full pl-10 pr-8 py-2 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-900 dark:text-dark-100 focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none"
              >
                <option value="date">Sort by Date</option>
                <option value="score">Sort by Score</option>
                <option value="subject">Sort by Subject</option>
              </select>
            </div>
          </div>
        </Card>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
          </div>
        ) : (
          <div className="space-y-4">
            {filteredResults.map((result) => {
              const subject = SUBJECTS.find((s) => String(s.id) === String(result.subjectId));
              return (
                <Card
                  key={result.id}
                  hover
                  padding="normal"
                  className="cursor-pointer"
onClick={() => navigate(`/results`)}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex items-center gap-4 sm:w-48 shrink-0">
                      <div className={`w-14 h-14 rounded-full flex items-center justify-center ${getGradeColor(result.grade)}`}>
                        <span className="text-lg font-bold">{result.grade ?? '—'}</span>
                      </div>
                      <div>
                        <p className={`text-2xl font-bold ${getScoreColor(result.score ?? 0)}`}>{result.score ?? 0}%</p>
                        <p className="text-xs text-dark-500 dark:text-dark-400">
                          {result.correct}/{result.totalQuestions ?? '?'} correct
                        </p>
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-semibold text-dark-900 dark:text-dark-100 truncate">
                        {result.quizTitle ?? 'Quiz'}
                      </h3>
                      <div className="flex items-center gap-3 mt-1 text-sm text-dark-500 dark:text-dark-400">
                        <span className="bg-dark-100 dark:bg-dark-800 px-2 py-0.5 rounded text-xs">
                          {subject?.name || 'Unknown'}
                        </span>
                        <span className="flex items-center gap-1">
                          <Target className="w-3 h-3" />
                          {result.difficulty ?? '—'}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatTime(result.timeTaken ?? 0)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {result.date ? new Date(result.date).toLocaleDateString() : '—'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        className="p-2 hover:bg-dark-100 rounded-lg"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/quizzes/${result.quizId}`);
                        }}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        className="p-2 hover:bg-dark-100 rounded-lg"
                        onClick={(e) => {
                          e.stopPropagation();
                          alert('Download feature coming soon!');
                        }}
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <ChevronRight className="w-5 h-5 text-dark-400 hidden sm:block" />
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-dark-200 dark:border-dark-700">
                    <div className="w-full bg-dark-200 dark:bg-dark-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          (result.score ?? 0) >= 80
                            ? 'bg-secondary-500'
                            : (result.score ?? 0) >= 60
                            ? 'bg-primary-500'
                            : (result.score ?? 0) >= 50
                            ? 'bg-accent-500'
                            : 'bg-danger-500'
                        }`}
                        style={{ width: `${result.score ?? 0}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between mt-2 text-xs text-dark-500 dark:text-dark-400">
                      <span>{result.wrong ?? 0} wrong</span>
                      <span>{result.unanswered ?? 0} unanswered</span>
                    </div>
                  </div>
                </Card>
              );
            })}

            {filteredResults.length === 0 && (
              <Card padding="large" className="text-center py-12">
                <Award className="w-12 h-12 text-dark-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-2">No Results Yet</h3>
                <p className="text-dark-500 dark:text-dark-400 mb-4">Take your first quiz to see results here.</p>
                <button className="btn-primary" onClick={() => navigate('/quizzes')}>
                  Browse Quizzes
                </button>
              </Card>
            )}
          </div>
        )}
      </div>
    </StudentLayout>
  );
};

export default Results;

