import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import Card from '@/components/common/Card';
import { SUBJECTS } from '@/utils/constants';
import { ArrowLeft, Download, FileText, BarChart3, Users, Calendar, Filter, TrendingUp, Award, BookOpen } from 'lucide-react';
import StudentLayout from '@/components/layout/StudentLayout';

const Reports = () => {
  const navigate = useNavigate();
  const [reportType, setReportType] = useState('performance');
  const [dateRange, setDateRange] = useState('last-30-days');

  const reportTypes = [
    { id: 'performance', label: 'Performance Report', icon: TrendingUp, description: 'Student scores and progress' },
    { id: 'attendance', label: 'Attendance Report', icon: Calendar, description: 'Study hours and activity' },
    { id: 'subject', label: 'Subject Analysis', icon: BookOpen, description: 'Subject-wise breakdown' },
    { id: 'gce', label: 'GCE Readiness', icon: Award, description: 'Exam preparation status' },
  ];

  return (
    <StudentLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <button onClick={() => navigate('/admin/dashboard')} className="inline-flex items-center gap-2 text-dark-500 dark:text-dark-400 hover:text-primary-600 mb-4">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to Dashboard</span>
          </button>
          <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">Reports & Analytics</h1>
          <p className="text-dark-500 dark:text-dark-400">Generate and download platform reports</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Report Type Selection */}
          <div className="lg:col-span-1 space-y-4">
            <h2 className="text-lg font-semibold text-dark-900 dark:text-dark-100">Report Type</h2>
            {reportTypes.map((type) => (
              <Card 
                key={type.id} 
                padding="normal" 
                className={`cursor-pointer ${reportType === type.id ? 'border-2 border-primary-500 bg-primary-50 dark:bg-primary-900/20' : ''}`}
                onClick={() => setReportType(type.id)}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${reportType === type.id ? 'bg-primary-100 dark:bg-primary-900/30' : 'bg-dark-100 dark:bg-dark-800'}`}>
                    <type.icon className={`w-5 h-5 ${reportType === type.id ? 'text-primary-600' : 'text-dark-500'}`} />
                  </div>
                  <div>
                    <p className={`font-medium ${reportType === type.id ? 'text-primary-700 dark:text-primary-400' : 'text-dark-900 dark:text-dark-100'}`}>{type.label}</p>
                    <p className="text-xs text-dark-500 dark:text-dark-400">{type.description}</p>
                  </div>
                </div>
              </Card>
            ))}

            <h2 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mt-6">Date Range</h2>
            <select 
              className="w-full px-4 py-2.5 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-900 dark:text-dark-100"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
            >
              <option value="last-7-days">Last 7 Days</option>
              <option value="last-30-days">Last 30 Days</option>
              <option value="last-90-days">Last 90 Days</option>
              <option value="this-year">This Year</option>
              <option value="all-time">All Time</option>
            </select>

            <Button variant="primary" fullWidth className="mt-4">
              <BarChart3 className="w-4 h-4" />
              Generate Report
            </Button>
          </div>

          {/* Report Preview */}
          <div className="lg:col-span-2">
            <Card padding="large">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-dark-900 dark:text-dark-100">Report Preview</h2>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4" />
                    PDF
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4" />
                    CSV
                  </Button>
                </div>
              </div>

              {/* Mock Report Content */}
              <div className="space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-dark-50 dark:bg-dark-800/50 rounded-lg p-4 text-center">
                    <p className="text-2xl font-bold text-dark-900 dark:text-dark-100">1,245</p>
                    <p className="text-xs text-dark-500 dark:text-dark-400">Total Students</p>
                  </div>
                  <div className="bg-dark-50 dark:bg-dark-800/50 rounded-lg p-4 text-center">
                    <p className="text-2xl font-bold text-dark-900 dark:text-dark-100">8,420</p>
                    <p className="text-xs text-dark-500 dark:text-dark-400">Quiz Attempts</p>
                  </div>
                  <div className="bg-dark-50 dark:bg-dark-800/50 rounded-lg p-4 text-center">
                    <p className="text-2xl font-bold text-dark-900 dark:text-dark-100">74%</p>
                    <p className="text-xs text-dark-500 dark:text-dark-400">Avg Score</p>
                  </div>
                  <div className="bg-dark-50 dark:bg-dark-800/50 rounded-lg p-4 text-center">
                    <p className="text-2xl font-bold text-dark-900 dark:text-dark-100">156h</p>
                    <p className="text-xs text-dark-500 dark:text-dark-400">Study Hours</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-dark-900 dark:text-dark-100 mb-3">Top Performing Subjects</h3>
                  <div className="space-y-3">
                    {SUBJECTS.slice(0, 5).map((subject, i) => (
                      <div key={subject.id} className="flex items-center gap-3">
                        <span className="text-sm font-medium w-6">{i + 1}</span>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm text-dark-700 dark:text-dark-300">{subject.name}</span>
                            <span className="text-sm font-bold text-dark-900 dark:text-dark-100">{85 - i * 5}%</span>
                          </div>
                          <div className="w-full bg-dark-200 dark:bg-dark-700 rounded-full h-2">
                            <div className="bg-primary-600 h-2 rounded-full" style={{ width: `${85 - i * 5}%` }}></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-dark-50 dark:bg-dark-800/50 rounded-lg p-4">
                  <h3 className="font-semibold text-dark-900 dark:text-dark-100 mb-2">Report Summary</h3>
                  <p className="text-sm text-dark-600 dark:text-dark-400">
                    This report covers all student activities from the selected period. 
                    Data includes quiz scores, study hours, subject progress, and GCE readiness indicators.
                    Export to PDF or CSV for detailed analysis.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </StudentLayout>
  );
};

export default Reports;