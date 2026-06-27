import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '@/components/common/Card';
import { TrendingUp, TrendingDown, Target, Award, Calendar, BarChart3, Activity } from 'lucide-react';
import StudentLayout from '@/components/layout/StudentLayout';
import {
  LineChart, Line, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';

const mockProgressData = [
  { month: 'Jan', score: 45, quizzes: 2 },
  { month: 'Feb', score: 52, quizzes: 3 },
  { month: 'Mar', score: 58, quizzes: 4 },
  { month: 'Apr', score: 65, quizzes: 5 },
  { month: 'May', score: 72, quizzes: 6 },
  { month: 'Jun', score: 78, quizzes: 8 },
];

const mockSubjectPerformance = [
  { subject: 'Biology', score: 82, quizzes: 5 },
  { subject: 'Chemistry', score: 68, quizzes: 4 },
  { subject: 'Math', score: 75, quizzes: 6 },
  { subject: 'Physics', score: 55, quizzes: 3 },
  { subject: 'English', score: 88, quizzes: 4 },
  { subject: 'CS', score: 90, quizzes: 3 },
];

const mockRadarData = [
  { subject: 'Biology', A: 80, B: 65, fullMark: 100 },
  { subject: 'Chemistry', A: 70, B: 55, fullMark: 100 },
  { subject: 'Math', A: 75, B: 60, fullMark: 100 },
  { subject: 'Physics', A: 60, B: 45, fullMark: 100 },
  { subject: 'English', A: 85, B: 70, fullMark: 100 },
  { subject: 'CS', A: 90, B: 75, fullMark: 100 },
];

const mockDifficultyBreakdown = [
  { name: 'Easy', value: 35, color: '#10B981' },
  { name: 'Medium', value: 40, color: '#F59E0B' },
  { name: 'Hard', value: 25, color: '#EF4444' },
];

const mockWeeklyActivity = [
  { day: 'Mon', hours: 2.5 },
  { day: 'Tue', hours: 3.0 },
  { day: 'Wed', hours: 1.5 },
  { day: 'Thu', hours: 4.0 },
  { day: 'Fri', hours: 2.0 },
  { day: 'Sat', hours: 5.0 },
  { day: 'Sun', hours: 3.5 },
];

const Analytics = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const fetchData = async () => {
      await new Promise(resolve => setTimeout(resolve, 800));
      setLoading(false);
    };
    fetchData();
  }, []);

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-secondary-600';
    if (score >= 60) return 'text-primary-600';
    if (score >= 50) return 'text-accent-600';
    return 'text-danger-600';
  };

  return (
    <StudentLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">Performance Analytics</h1>
          <p className="text-dark-500 dark:text-dark-400">Track your learning progress and identify trends</p>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {['overview', 'subjects', 'trends', 'activity'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg font-medium text-sm capitalize transition-all ${
                activeTab === tab
                  ? 'bg-primary-600 text-white'
                  : 'bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-400 hover:bg-dark-200 dark:hover:bg-dark-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
          </div>
        ) : (
          <>
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <Card padding="normal" className="text-center">
                    <TrendingUp className="w-8 h-8 text-secondary-600 mx-auto mb-2" />
                    <p className="text-3xl font-bold text-dark-900 dark:text-dark-100">78%</p>
                    <p className="text-xs text-dark-500 dark:text-dark-400">Avg. Score</p>
                  </Card>
                  <Card padding="normal" className="text-center">
                    <Target className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                    <p className="text-3xl font-bold text-dark-900 dark:text-dark-100">32</p>
                    <p className="text-xs text-dark-500 dark:text-dark-400">Quizzes Taken</p>
                  </Card>
                  <Card padding="normal" className="text-center">
                    <Award className="w-8 h-8 text-accent-600 mx-auto mb-2" />
                    <p className="text-3xl font-bold text-dark-900 dark:text-dark-100">12</p>
                    <p className="text-xs text-dark-500 dark:text-dark-400">A Grades</p>
                  </Card>
                  <Card padding="normal" className="text-center">
                    <Calendar className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                    <p className="text-3xl font-bold text-dark-900 dark:text-dark-100">45h</p>
                    <p className="text-xs text-dark-500 dark:text-dark-400">Study Time</p>
                  </Card>
                </div>

                <Card padding="large">
                  <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-4">Score Progress Over Time</h3>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={mockProgressData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="score" stroke="#4F46E5" strokeWidth={3} name="Avg Score (%)" dot={{ fill: '#4F46E5' }} />
                        <Line type="monotone" dataKey="quizzes" stroke="#10B981" strokeWidth={2} name="Quizzes Taken" dot={{ fill: '#10B981' }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card padding="large">
                    <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-4">Subject Performance</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={mockSubjectPerformance}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="subject" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="score" fill="#4F46E5" name="Score (%)" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>

                  <Card padding="large">
                    <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-4">Difficulty Distribution</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={mockDifficultyBreakdown} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                            {mockDifficultyBreakdown.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>
                </div>
              </div>
            )}

            {/* SUBJECTS TAB */}
            {activeTab === 'subjects' && (
              <div className="space-y-6">
                <Card padding="large">
                  <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-6">Subject Breakdown</h3>
                  <div className="space-y-4">
                    {mockSubjectPerformance.map((subject, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <div className="w-24 shrink-0">
                          <p className="text-sm font-medium text-dark-900 dark:text-dark-100">{subject.subject}</p>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <div className="flex-1 bg-dark-200 dark:bg-dark-700 rounded-full h-3">
                              <div 
                                className={`h-3 rounded-full ${
                                  subject.score >= 80 ? 'bg-secondary-500' :
                                  subject.score >= 60 ? 'bg-primary-500' :
                                  subject.score >= 50 ? 'bg-accent-500' :
                                  'bg-danger-500'
                                }`}
                                style={{ width: `${subject.score}%` }}
                              ></div>
                            </div>
                            <span className={`text-sm font-bold w-12 ${getScoreColor(subject.score)}`}>
                              {subject.score}%
                            </span>
                          </div>
                        </div>
                        <div className="w-20 text-right">
                          <p className="text-xs text-dark-500 dark:text-dark-400">{subject.quizzes} quizzes</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card padding="large">
                  <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-4">Skills Radar</h3>
                  <div className="h-96">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={mockRadarData}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="subject" />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} />
                        <Radar name="Current Score" dataKey="A" stroke="#4F46E5" fill="#4F46E5" fillOpacity={0.3} />
                        <Radar name="Previous Month" dataKey="B" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
                        <Legend />
                        <Tooltip />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>
              </div>
            )}

            {/* TRENDS TAB */}
            {activeTab === 'trends' && (
              <div className="space-y-6">
                <Card padding="large">
                  <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-4">Score Trend Analysis</h3>
                  <div className="h-96">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={mockProgressData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="score" stroke="#4F46E5" strokeWidth={3} name="Score %" dot={{ r: 6 }} activeDot={{ r: 8 }} />
                        <Line type="monotone" dataKey="quizzes" stroke="#10B981" strokeWidth={2} name="Quizzes" dot={{ r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Card padding="large">
                    <div className="flex items-center gap-3 mb-4">
                      <TrendingUp className="w-6 h-6 text-secondary-600" />
                      <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-100">Improvement</h3>
                    </div>
                    <p className="text-4xl font-bold text-secondary-600 mb-2">+33%</p>
                    <p className="text-sm text-dark-500 dark:text-dark-400">Score improvement since January</p>
                    <div className="mt-4 p-3 bg-secondary-50 dark:bg-secondary-900/20 rounded-lg">
                      <p className="text-sm text-secondary-700 dark:text-secondary-400">
                        You're consistently improving! Keep up the good work.
                      </p>
                    </div>
                  </Card>

                  <Card padding="large">
                    <div className="flex items-center gap-3 mb-4">
                      <TrendingDown className="w-6 h-6 text-danger-600" />
                      <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-100">Needs Attention</h3>
                    </div>
                    <p className="text-4xl font-bold text-danger-600 mb-2">Physics</p>
                    <p className="text-sm text-dark-500 dark:text-dark-400">Lowest performing subject</p>
                    <div className="mt-4 p-3 bg-danger-50 dark:bg-danger-900/20 rounded-lg">
                      <p className="text-sm text-danger-700 dark:text-danger-400">
                        Focus on Newton's Laws and mechanics. Recommended: 2 extra hours/week.
                      </p>
                    </div>
                  </Card>
                </div>
              </div>
            )}

            {/* ACTIVITY TAB */}
            {activeTab === 'activity' && (
              <div className="space-y-6">
                <Card padding="large">
                  <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-4">Weekly Study Hours</h3>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={mockWeeklyActivity}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="day" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="hours" fill="#4F46E5" name="Hours" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <Card padding="large" className="text-center">
                    <Activity className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                    <p className="text-3xl font-bold text-dark-900 dark:text-dark-100">21.5h</p>
                    <p className="text-sm text-dark-500 dark:text-dark-400">This Week</p>
                  </Card>
                  <Card padding="large" className="text-center">
                    <Calendar className="w-8 h-8 text-secondary-600 mx-auto mb-2" />
                    <p className="text-3xl font-bold text-dark-900 dark:text-dark-100">85h</p>
                    <p className="text-sm text-dark-500 dark:text-dark-400">This Month</p>
                  </Card>
                  <Card padding="large" className="text-center">
                    <Target className="w-8 h-8 text-accent-600 mx-auto mb-2" />
                    <p className="text-3xl font-bold text-dark-900 dark:text-dark-100">92%</p>
                    <p className="text-sm text-dark-500 dark:text-dark-400">Goal Achievement</p>
                  </Card>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </StudentLayout>
  );
};

export default Analytics;