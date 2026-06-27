import { Button } from '@/components/common/Button';
import Card from '@/components/common/Card';
import StudentLayout from '@/components/layout/StudentLayout';
import { useAuth } from '@/context/AuthContext';
import api from '@/services/api';
import { BookOpen, Calendar, ClipboardList, TrendingUp } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [weeklyPlans, setWeeklyPlans] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);
      setError('');
      try {
        const [subjectsResponse, attemptsResponse, plansResponse] = await Promise.all([
          api.get('/subjects'),
          api.get('/quiz-attempts'),
          api.get('/study-plans/weekly'),
        ]);

        setSubjects(subjectsResponse.data || []);
        setAttempts(attemptsResponse.data || []);
        setWeeklyPlans(plansResponse.data || {});
      } catch (err) {
        console.error('Dashboard load error:', err);
        setError('Unable to load dashboard data. Please refresh or try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const stats = useMemo(() => {
    const subjectsCount = subjects.length;
    const quizzesTaken = attempts.length;
    const averageScore = quizzesTaken > 0
      ? `${Math.round(attempts.reduce((sum, attempt) => sum + (attempt.score || 0), 0) / quizzesTaken)}%`
      : '0%';
    const studyStreak = Object.keys(weeklyPlans).length;

    return [
      { label: 'Subjects', value: subjectsCount, icon: BookOpen, color: 'primary' },
      { label: 'Quizzes Taken', value: quizzesTaken, icon: ClipboardList, color: 'secondary' },
      { label: 'Average Score', value: averageScore, icon: TrendingUp, color: 'accent' },
      { label: 'Study Streak', value: `${studyStreak} days`, icon: Calendar, color: 'danger' },
    ];
  }, [subjects, attempts, weeklyPlans]);

  return (
    <StudentLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">Dashboard</h1>
          <p className="text-dark-500 dark:text-dark-400">Welcome back, {user?.name || 'Student'}!</p>
        </div>

        {error ? (
          <Card padding="large" className="mb-8">
            <p className="text-dark-700 dark:text-dark-200">{error}</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, i) => (
              <Card key={i} hover padding="normal">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg bg-${stat.color}-100 dark:bg-${stat.color}-900/30`}>
                    <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-dark-900 dark:text-dark-100">{stat.value}</p>
                    <p className="text-sm text-dark-500 dark:text-dark-400">{stat.label}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card padding="large">
            <h2 className="text-xl font-semibold text-dark-900 dark:text-dark-100 mb-4">Continue Learning</h2>
            <p className="text-dark-500 dark:text-dark-400 mb-4">Browse your subjects</p>
            <Button variant="primary" onClick={() => navigate('/subjects')}>View Subjects</Button>
            {subjects.length === 0 && !loading && (
              <p className="text-sm text-dark-500 dark:text-dark-400 mt-3">You haven't enrolled in any subjects yet.</p>
            )}
          </Card>
          <Card padding="large">
            <h2 className="text-xl font-semibold text-dark-900 dark:text-dark-100 mb-4">Take a Quiz</h2>
            <p className="text-dark-500 dark:text-dark-400 mb-4">Test your knowledge</p>
            <Button variant="secondary" onClick={() => navigate('/quizzes')}>Start Quiz</Button>
          </Card>
          <Card padding="large">
            <h2 className="text-xl font-semibold text-dark-900 dark:text-dark-100 mb-4">View Results</h2>
            <p className="text-dark-500 dark:text-dark-400 mb-4">Track your progress</p>
            <Button variant="outline" onClick={() => navigate('/results')}>View Results</Button>
          </Card>
          <Card padding="large">
            <h2 className="text-xl font-semibold text-dark-900 dark:text-dark-100 mb-4">Study Plan</h2>
            <p className="text-dark-500 dark:text-dark-400 mb-4">Your personalized schedule</p>
            <Button variant="outline" onClick={() => navigate('/study-plan')}>View Plan</Button>
          </Card>
          <Card padding="large">
            <h2 className="text-xl font-semibold text-dark-900 dark:text-dark-100 mb-4">GCE Practice</h2>
            <p className="text-dark-500 dark:text-dark-400 mb-4">Simulate real exam conditions</p>
            <Button variant="outline" onClick={() => navigate('/gce-simulator')}>Start GCE Sim</Button>
          </Card>
          <Card padding="large">
            <h2 className="text-xl font-semibold text-dark-900 dark:text-dark-100 mb-4">Analytics</h2>
            <p className="text-dark-500 dark:text-dark-400 mb-4">View your performance</p>
            <Button variant="outline" onClick={() => navigate('/analytics')}>View Analytics</Button>
          </Card>
          <Card padding="large">
            <h2 className="text-xl font-semibold text-dark-900 dark:text-dark-100 mb-4">My Profile</h2>
            <p className="text-dark-500 dark:text-dark-400 mb-4">Manage your account</p>
            <Button variant="outline" onClick={() => navigate('/profile')}>View Profile</Button>
          </Card>
        </div>
      </div>
    </StudentLayout>
  );
};

export default StudentDashboard;