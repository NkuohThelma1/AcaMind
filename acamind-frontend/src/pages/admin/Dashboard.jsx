import { Button } from '@/components/common/Button';
import Card from '@/components/common/Card';
import StudentLayout from '@/components/layout/StudentLayout';
import { useAuth } from '@/context/AuthContext';
import api from '@/services/api';
import { Award, BookOpen, Calendar, ClipboardList, Eye, TrendingUp, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [topStudents, setTopStudents] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        const response = await api.get('/admin/analytics');
        const { stats: analyticsStats, top_students, recent_activity } = response.data;
        setStats(analyticsStats || {});
        setTopStudents(top_students || []);
        setRecentActivity(recent_activity || []);
      } catch (err) {
        console.error('Admin analytics load error:', err);
        setError('Unable to load admin analytics. Please refresh the page.');
      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
  }, []);

  const formatActivityTime = (timestamp) => {
    if (!timestamp) return 'Unknown';
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  const renderActivityLabel = (item) => {
    const userName = item.user?.name || `Student #${item.user_id || ''}`;
    if (item.quiz) {
      return `Quiz completed by ${userName}`;
    }
    return `${userName} activity`;
  };

  const displayStatValue = (value, suffix = '') => {
    if (value === undefined || value === null) return '0';
    return `${value}${suffix}`;
  };

  const statsCards = [
    { label: 'Total Students', value: displayStatValue(stats?.total_students), icon: Users, color: 'primary' },
    { label: 'Active Students', value: displayStatValue(stats?.active_students), icon: ClipboardList, color: 'secondary' },
    { label: 'Total Quizzes', value: displayStatValue(stats?.total_quizzes), icon: BookOpen, color: 'accent' },
    { label: 'Completed Attempts', value: displayStatValue(stats?.total_quiz_attempts), icon: TrendingUp, color: 'danger' },
    { label: 'Subjects', value: displayStatValue(stats?.total_subjects), icon: Award, color: 'primary' },
    { label: 'Lessons', value: displayStatValue(stats?.total_lessons), icon: Calendar, color: 'secondary' },
  ];

  if (loading) {
    return (
      <StudentLayout>
        <div className="p-4 sm:p-6 lg:p-8 flex items-center justify-center h-screen">
          <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
        </div>
      </StudentLayout>
    );
  }

  return (
    <StudentLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">Admin Dashboard</h1>
          <p className="text-dark-500 dark:text-dark-400">Welcome back, {user?.name || 'Administrator'}!</p>
        </div>

        {error && (
          <Card padding="normal" className="mb-6 border border-danger-200 bg-danger-50 text-danger-700 dark:border-danger-800 dark:bg-danger-900/20">
            {error}
          </Card>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
          {statsCards.map((stat, i) => (
            <Card key={i} hover padding="normal">
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg bg-${stat.color}-100 dark:bg-${stat.color}-900/30`}>
                  <stat.icon className={`w-5 h-5 text-${stat.color}-600`} />
                </div>
                <div className="text-xs font-medium text-dark-500 dark:text-dark-400">
                  &nbsp;
                </div>
              </div>
              <p className="text-2xl font-bold text-dark-900 dark:text-dark-100">{stat.value}</p>
              <p className="text-xs text-dark-500 dark:text-dark-400">{stat.label}</p>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <Card padding="large" className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-dark-900 dark:text-dark-100">Recent Activity</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate('/admin/students')}>View All</Button>
            </div>
            <div className="space-y-3">
              {recentActivity.length > 0 ? recentActivity.map((activity, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-dark-50 dark:bg-dark-800/50">
                  <div className="w-2 h-2 rounded-full bg-secondary-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-dark-900 dark:text-dark-100">{renderActivityLabel(activity)}</p>
                    <p className="text-xs text-dark-500 dark:text-dark-400">
                      {activity.quiz?.title || activity.user?.name || 'Recent quiz activity'}
                    </p>
                  </div>
                  <span className="text-xs text-dark-400 dark:text-dark-500">{formatActivityTime(activity.completed_at || activity.updated_at || activity.created_at)}</span>
                </div>
              )) : (
                <p className="text-sm text-dark-500 dark:text-dark-400">No recent activity found.</p>
              )}
            </div>
          </Card>

          {/* Top Students */}
          <Card padding="large">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-dark-900 dark:text-dark-100">Top Students</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate('/admin/students')}>
                <Eye className="w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-3">
              {topStudents.length > 0 ? topStudents.map((student, i) => {
                const studentName = student.user?.name || student.name || `Student #${student.user_id || i + 1}`;
                const quizCount = student.quizzes_taken ?? student.quiz_attempts_count ?? 0;
                const avgScore = student.avg_score ?? 0;
                return (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-dark-50 dark:bg-dark-800/50">
                    <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-sm font-bold text-primary-600">
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-dark-900 dark:text-dark-100 truncate">{studentName}</p>
                      <p className="text-xs text-dark-500 dark:text-dark-400">{quizCount} quizzes</p>
                    </div>
                    <span className="text-sm font-bold text-secondary-600">{avgScore}%</span>
                  </div>
                );
              }) : (
                <p className="text-sm text-dark-500 dark:text-dark-400">No top students to display.</p>
              )}
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <Button variant="primary" onClick={() => navigate('/admin/students')}>
            <Users className="w-4 h-4" />
            Manage Students
          </Button>
          <Button variant="secondary" onClick={() => navigate('/admin/quizzes')}>
            <ClipboardList className="w-4 h-4" />
            Manage Quizzes
          </Button>
          <Button variant="outline" onClick={() => navigate('/admin/subjects')}>
            <BookOpen className="w-4 h-4" />
            Manage Subjects
          </Button>
          <Button variant="outline" onClick={() => navigate('/admin/reports')}>
            <TrendingUp className="w-4 h-4" />
            View Reports
          </Button>
        </div>
      </div>
    </StudentLayout>
  );
};

export default AdminDashboard;