import { Button } from '@/components/common/Button';
import Card from '@/components/common/Card';
import Input from '@/components/common/Input';
import Loader from '@/components/common/Loader';
import { useToast } from '@/components/common/Toast';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { authService } from '@/services/authService';
import {
    ArrowLeft,
    Award, BookOpen,
    Calendar,
    Camera,
    CheckCircle, Edit2,
    GraduationCap,
    IdCard, Lock,
    LogOut,
    Mail,
    Moon,
    Phone,
    Save,
    School,
    Sun,
    Target,
    User,
    X
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout, updateUser } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const levelLabel = user?.level === 'A_LEVEL'
    ? 'Advanced Level (A-Level)'
    : 'Ordinary Level (O-Level)';
  const toast = useToast();
  
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    studentId: '',
    bio: '',
    phone: '',
    school: '',
    grade: '',
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [syncedUserId, setSyncedUserId] = useState(null);

  // Hydrate the form from the authenticated user profile (render-time sync).
  if (user && user.id !== syncedUserId) {
    setSyncedUserId(user.id);
    setFormData({
      name: user.name || '',
      email: user.email || '',
      studentId: user.student_id || '',
      bio: user.bio || '',
      phone: user.phone || '',
      school: user.school || '',
      grade: user.grade || '',
    });
    setLoading(false);
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = await authService.updateProfile({
        name: formData.name,
        phone: formData.phone,
        school: formData.school,
        grade: formData.grade,
        bio: formData.bio,
      });
      if (updated) updateUser(updated);
      toast.success('Profile updated successfully!');
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setEditing(false);
    } catch (error) {
      const text = error.response?.data?.message || 'Could not update profile. Please try again.';
      toast.error(text);
      setMessage({ type: 'error', text });
    } finally {
      setSaving(false);
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };

  const handlePasswordUpdate = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      const message = 'Passwords do not match!';
      setMessage({ type: 'error', text: message });
      toast.error(message);
      return;
    }
    if (passwordData.newPassword.length < 8) {
      const message = 'Password must be at least 8 characters!';
      setMessage({ type: 'error', text: message });
      toast.error(message);
      return;
    }
    setSaving(true);
    try {
      await authService.changePassword({
        currentPassword: passwordData.currentPassword,
        password: passwordData.newPassword,
        passwordConfirmation: passwordData.confirmPassword,
      });
      const message = 'Password updated successfully!';
      toast.success(message);
      setMessage({ type: 'success', text: message });
      setShowPasswordForm(false);
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      const text = error.response?.data?.message || 'Could not update password. Please try again.';
      toast.error(text);
      setMessage({ type: 'error', text });
    } finally {
      setSaving(false);
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };

  const stats = [
    { label: 'Quizzes Completed', value: '32', icon: Target, color: 'primary' },
    { label: 'Study Hours', value: '145', icon: Calendar, color: 'secondary' },
    { label: 'Subjects', value: '10', icon: BookOpen, color: 'accent' },
    { label: 'Achievements', value: '8', icon: Award, color: 'danger' },
  ];

  const achievements = [
    { title: 'First Quiz', description: 'Completed your first quiz', date: '2026-01-15', icon: Target },
    { title: 'Perfect Score', description: 'Scored 100% on a quiz', date: '2026-02-20', icon: Award },
    { title: 'Study Streak', description: '7 days of continuous study', date: '2026-03-10', icon: Calendar },
    { title: 'Subject Master', description: 'Completed all lessons in a subject', date: '2026-04-05', icon: BookOpen },
    { title: 'GCE Ready', description: 'Completed 5 GCE practice exams', date: '2026-05-15', icon: CheckCircle },
  ];

  if (loading) {
    return <Loader fullScreen size="xl" text="Loading profile..." />;
  }

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      {/* Header */}
      <header className="bg-white dark:bg-dark-900 border-b border-dark-200 dark:border-dark-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <img src="/logo.svg" alt="AcaMind" className="w-8 h-8" />
              <span className="text-xl font-bold text-primary-600 dark:text-primary-400">AcaMind</span>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-800">
                {theme === 'dark' ? <Sun className="w-5 h-5 text-accent-500" /> : <Moon className="w-5 h-5 text-dark-600" />}
              </button>
              <span className="text-sm text-dark-600 dark:text-dark-400 hidden sm:block">{user?.name}</span>
              <Button variant="ghost" size="sm" onClick={logout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/dashboard')}
          className="inline-flex items-center gap-2 text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back to Dashboard</span>
        </button>

        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
              <User className="w-12 h-12 text-primary-600" />
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white hover:bg-primary-700">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">{formData.name}</h1>
            <p className="text-dark-500 dark:text-dark-400">{formData.email}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded text-xs font-medium">
                {levelLabel}
              </span>
              <span className="px-2 py-1 bg-secondary-100 dark:bg-secondary-900/30 text-secondary-700 dark:text-secondary-400 rounded text-xs font-medium">
                Student
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            {editing ? (
              <>
                <Button variant="outline" onClick={() => setEditing(false)} disabled={saving}>
                  <X className="w-4 h-4" />
                  Cancel
                </Button>
                <Button variant="primary" onClick={handleSave} isLoading={saving}>
                  <Save className="w-4 h-4" />
                  Save
                </Button>
              </>
            ) : (
              <Button variant="outline" onClick={() => setEditing(true)}>
                <Edit2 className="w-4 h-4" />
                Edit Profile
              </Button>
            )}
          </div>
        </div>

        {/* Message Alert */}
        {message.text && (
          <div className={`mb-6 p-4 rounded-lg ${
            message.type === 'success' 
              ? 'bg-secondary-50 text-secondary-700 dark:bg-secondary-900/20 dark:text-secondary-400' 
              : 'bg-danger-50 text-danger-700 dark:bg-danger-900/20 dark:text-danger-400'
          }`}>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>{message.text}</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <Card padding="large">
              <h2 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-4">Personal Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  icon={User}
                  disabled={!editing}
                />
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  icon={Mail}
                  disabled={!editing}
                />
                <Input
                  label="Student ID"
                  name="studentId"
                  value={formData.studentId}
                  onChange={handleChange}
                  icon={IdCard}
                  disabled={!editing}
                />
                <Input
                  label="Phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  icon={Phone}
                  disabled={!editing}
                />
                <Input
                  label="School"
                  name="school"
                  value={formData.school}
                  onChange={handleChange}
                  icon={School}
                  disabled={!editing}
                />
                <Input
                  label="Grade/Form"
                  name="grade"
                  value={formData.grade}
                  onChange={handleChange}
                  icon={GraduationCap}
                  disabled={!editing}
                />
              </div>
              <div className="mt-4">
                <label className="label">Bio</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  disabled={!editing}
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-900 dark:text-dark-100 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-60"
                />
              </div>
            </Card>

            {/* Password Change */}
            <Card padding="large">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-dark-900 dark:text-dark-100">Password</h2>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setShowPasswordForm(!showPasswordForm)}
                >
                  {showPasswordForm ? 'Cancel' : 'Change Password'}
                </Button>
              </div>
              
              {showPasswordForm && (
                <div className="space-y-4">
                  <Input
                    label="Current Password"
                    name="currentPassword"
                    type="password"
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                    icon={Lock}
                  />
                  <Input
                    label="New Password"
                    name="newPassword"
                    type="password"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    icon={Lock}
                  />
                  <Input
                    label="Confirm New Password"
                    name="confirmPassword"
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    icon={Lock}
                  />
                  <Button 
                    variant="primary" 
                    onClick={handlePasswordUpdate}
                    isLoading={saving}
                  >
                    Update Password
                  </Button>
                </div>
              )}
              
              {!showPasswordForm && (
                <p className="text-sm text-dark-500 dark:text-dark-400">
                  Last changed: 3 months ago
                </p>
              )}
            </Card>

            {/* Achievements */}
            <Card padding="large">
              <h2 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-4">Achievements</h2>
              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div 
                    key={index} 
                    className="flex items-center gap-4 p-3 rounded-lg bg-dark-50 dark:bg-dark-800/50 hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
                  >
                    <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center shrink-0">
                      <achievement.icon className="w-5 h-5 text-primary-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-dark-900 dark:text-dark-100">{achievement.title}</p>
                      <p className="text-sm text-dark-500 dark:text-dark-400">{achievement.description}</p>
                    </div>
                    <span className="text-xs text-dark-400 dark:text-dark-500">{achievement.date}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column - Stats & Settings */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card padding="large">
              <h2 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-4">Statistics</h2>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <div key={i} className="text-center p-3 bg-dark-50 dark:bg-dark-800/50 rounded-lg">
                    <stat.icon className={`w-6 h-6 text-${stat.color}-600 mx-auto mb-1`} />
                    <p className="text-xl font-bold text-dark-900 dark:text-dark-100">{stat.value}</p>
                    <p className="text-xs text-dark-500 dark:text-dark-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Preferences */}
            <Card padding="large">
              <h2 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-4">Preferences</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-dark-900 dark:text-dark-100">Dark Mode</p>
                    <p className="text-sm text-dark-500 dark:text-dark-400">Toggle dark/light theme</p>
                  </div>
                  <button
                    onClick={toggleTheme}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      theme === 'dark' ? 'bg-primary-600' : 'bg-dark-300'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                      theme === 'dark' ? 'translate-x-6' : 'translate-x-0.5'
                    }`} />
                  </button>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-dark-200 dark:border-dark-700">
                  <div>
                    <p className="font-medium text-dark-900 dark:text-dark-100">Email Notifications</p>
                    <p className="text-sm text-dark-500 dark:text-dark-400">Receive study reminders</p>
                  </div>
                  <button className="w-12 h-6 rounded-full bg-primary-600">
                    <div className="w-5 h-5 rounded-full bg-white translate-x-6" />
                  </button>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-dark-200 dark:border-dark-700">
                  <div>
                    <p className="font-medium text-dark-900 dark:text-dark-100">Weekly Reports</p>
                    <p className="text-sm text-dark-500 dark:text-dark-400">Get progress summary</p>
                  </div>
                  <button className="w-12 h-6 rounded-full bg-primary-600">
                    <div className="w-5 h-5 rounded-full bg-white translate-x-6" />
                  </button>
                </div>
              </div>
            </Card>

            {/* Danger Zone */}
            <Card padding="large" className="border-danger-200 dark:border-danger-800">
              <h2 className="text-lg font-semibold text-danger-600 mb-4">Danger Zone</h2>
              <div className="space-y-3">
                <Button variant="outline" fullWidth className="border-danger-300 text-danger-600 hover:bg-danger-50">
                  Export My Data
                </Button>
                <Button variant="danger" fullWidth onClick={() => {
                  if (window.confirm('Are you sure? This cannot be undone!')) {
                    alert('Account deletion request submitted.');
                  }
                }}>
                  Delete Account
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;