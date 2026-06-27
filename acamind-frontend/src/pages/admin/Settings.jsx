import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import Input from '@/components/common/Input';
import Card from '@/components/common/Card';
import { ArrowLeft, Save, Globe, Bell, Shield, Database, Palette, Mail } from 'lucide-react';
import StudentLayout from '@/components/layout/StudentLayout';

const Settings = () => {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 1000));
    setMessage('Settings saved successfully!');
    setSaving(false);
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <StudentLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <button onClick={() => navigate('/admin/dashboard')} className="inline-flex items-center gap-2 text-dark-500 dark:text-dark-400 hover:text-primary-600 mb-4">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to Dashboard</span>
          </button>
          <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">Platform Settings</h1>
          <p className="text-dark-500 dark:text-dark-400">Configure system preferences and defaults</p>
        </div>

        {message && (
          <div className="mb-6 p-4 rounded-lg bg-secondary-50 text-secondary-700 dark:bg-secondary-900/20 dark:text-secondary-400">
            {message}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* General Settings */}
          <Card padding="large">
            <div className="flex items-center gap-3 mb-6">
              <Globe className="w-6 h-6 text-primary-600" />
              <h2 className="text-lg font-semibold text-dark-900 dark:text-dark-100">General Settings</h2>
            </div>
            <div className="space-y-4">
              <Input label="Platform Name" value="AcaMind" icon={Globe} />
              <Input label="Contact Email" value="admin@acamind.com" type="email" icon={Mail} />
              <div>
                <label className="label">Default Language</label>
                <select className="input">
                  <option>English</option>
                  <option>French</option>
                </select>
              </div>
              <div>
                <label className="label">Timezone</label>
                <select className="input">
                  <option>WAT (West Africa Time)</option>
                  <option>GMT (Greenwich Mean Time)</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Quiz Settings */}
          <Card padding="large">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-6 h-6 text-secondary-600" />
              <h2 className="text-lg font-semibold text-dark-900 dark:text-dark-100">Quiz Defaults</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="label">Default Quiz Duration (minutes)</label>
                <input type="number" className="input" value="15" />
              </div>
              <div>
                <label className="label">Questions Per Quiz</label>
                <input type="number" className="input" value="10" />
              </div>
              <div>
                <label className="label">Passing Score (%)</label>
                <input type="number" className="input" value="50" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-dark-900 dark:text-dark-100">Show Correct Answers</p>
                  <p className="text-sm text-dark-500 dark:text-dark-400">After quiz completion</p>
                </div>
                <button className="w-12 h-6 rounded-full bg-primary-600">
                  <div className="w-5 h-5 rounded-full bg-white translate-x-6" />
                </button>
              </div>
            </div>
          </Card>

          {/* GCE Settings */}
          <Card padding="large">
            <div className="flex items-center gap-3 mb-6">
              <Database className="w-6 h-6 text-accent-600" />
              <h2 className="text-lg font-semibold text-dark-900 dark:text-dark-100">GCE Configuration</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="label">GCE Exam Year</label>
                <input type="text" className="input" value="2025" />
              </div>
              <div>
                <label className="label">Grade Thresholds</label>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-8 text-sm">A:</span>
                    <input type="number" className="input flex-1" value="80" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-8 text-sm">B:</span>
                    <input type="number" className="input flex-1" value="70" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-8 text-sm">C:</span>
                    <input type="number" className="input flex-1" value="60" />
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Notifications */}
          <Card padding="large">
            <div className="flex items-center gap-3 mb-6">
              <Bell className="w-6 h-6 text-danger-600" />
              <h2 className="text-lg font-semibold text-dark-900 dark:text-dark-100">Notifications</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-dark-900 dark:text-dark-100">New Student Registration</p>
                  <p className="text-sm text-dark-500 dark:text-dark-400">Email alert when student signs up</p>
                </div>
                <button className="w-12 h-6 rounded-full bg-primary-600">
                  <div className="w-5 h-5 rounded-full bg-white translate-x-6" />
                </button>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-dark-200 dark:border-dark-700">
                <div>
                  <p className="font-medium text-dark-900 dark:text-dark-100">Quiz Completion</p>
                  <p className="text-sm text-dark-500 dark:text-dark-400">Notify when student finishes quiz</p>
                </div>
                <button className="w-12 h-6 rounded-full bg-primary-600">
                  <div className="w-5 h-5 rounded-full bg-white translate-x-6" />
                </button>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-dark-200 dark:border-dark-700">
                <div>
                  <p className="font-medium text-dark-900 dark:text-dark-100">Weekly Reports</p>
                  <p className="text-sm text-dark-500 dark:text-dark-400">Send summary every Monday</p>
                </div>
                <button className="w-12 h-6 rounded-full bg-dark-300">
                  <div className="w-5 h-5 rounded-full bg-white translate-x-0.5" />
                </button>
              </div>
            </div>
          </Card>
        </div>

        <div className="mt-8 flex justify-end">
          <Button variant="primary" onClick={handleSave} isLoading={saving}>
            <Save className="w-4 h-4" />
            Save All Settings
          </Button>
        </div>
      </div>
    </StudentLayout>
  );
};

export default Settings;