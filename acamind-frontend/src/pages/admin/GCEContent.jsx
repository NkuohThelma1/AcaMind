import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import Card from '@/components/common/Card';
import { SUBJECTS } from '@/utils/constants';
import { ArrowLeft, Plus, Upload, FileText, Calendar, Clock, Eye, Trash2, CheckCircle, Award } from 'lucide-react';
import StudentLayout from '@/components/layout/StudentLayout';

const mockGCEExams = [
  { id: 1, title: 'GCE O/L Biology 2025', subjectId: 'biology', year: '2025', session: 'June', paper: 'Paper 1', questions: 40, duration: 60, status: 'published' },
  { id: 2, title: 'GCE O/L Biology 2025', subjectId: 'biology', year: '2025', session: 'June', paper: 'Paper 2', questions: 6, duration: 120, status: 'published' },
  { id: 3, title: 'GCE O/L Chemistry 2025', subjectId: 'chemistry', year: '2025', session: 'June', paper: 'Paper 1', questions: 40, duration: 60, status: 'published' },
  { id: 4, title: 'GCE O/L Mathematics 2024', subjectId: 'pure-mathematics', year: '2024', session: 'November', paper: 'Paper 1', questions: 50, duration: 90, status: 'draft' },
  { id: 5, title: 'GCE O/L Physics 2025', subjectId: 'physics', year: '2025', session: 'June', paper: 'Paper 1', questions: 40, duration: 60, status: 'published' },
];

const GCEContent = () => {
  const navigate = useNavigate();
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    const load = async () => {
      await new Promise(r => setTimeout(r, 500));
      setExams(mockGCEExams);
      setLoading(false);
    };
    load();
  }, []);

  return (
    <StudentLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <button onClick={() => navigate('/admin/dashboard')} className="inline-flex items-center gap-2 text-dark-500 dark:text-dark-400 hover:text-primary-600 mb-4">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to Dashboard</span>
          </button>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">GCE Content Manager</h1>
              <p className="text-dark-500 dark:text-dark-400">Upload and manage past GCE examination papers</p>
            </div>
            <Button variant="primary" onClick={() => setShowCreateModal(true)}>
              <Plus className="w-4 h-4" />
              Add Exam
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card padding="normal" className="text-center">
            <Award className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-dark-900 dark:text-dark-100">{exams.length}</p>
            <p className="text-xs text-dark-500 dark:text-dark-400">Total Exams</p>
          </Card>
          <Card padding="normal" className="text-center">
            <CheckCircle className="w-8 h-8 text-secondary-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-dark-900 dark:text-dark-100">{exams.filter(e => e.status === 'published').length}</p>
            <p className="text-xs text-dark-500 dark:text-dark-400">Published</p>
          </Card>
          <Card padding="normal" className="text-center">
            <Calendar className="w-8 h-8 text-accent-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-dark-900 dark:text-dark-100">3</p>
            <p className="text-xs text-dark-500 dark:text-dark-400">Years Available</p>
          </Card>
        </div>

        <Card padding="none" className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-dark-50 dark:bg-dark-800/50 border-b border-dark-200 dark:border-dark-700">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Exam</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Subject</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Year</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Paper</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Questions</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Duration</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Status</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-dark-700 dark:text-dark-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {exams.map((exam) => {
                  const subject = SUBJECTS.find(s => s.id === exam.subjectId);
                  return (
                    <tr key={exam.id} className="border-b border-dark-200 dark:border-dark-700 hover:bg-dark-50 dark:hover:bg-dark-800/50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center">
                            <FileText className="w-4 h-4 text-accent-600" />
                          </div>
                          <p className="text-sm font-medium text-dark-900 dark:text-dark-100">{exam.title}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded text-xs font-medium bg-${subject?.color || 'primary'}-100 text-${subject?.color || 'primary'}-700 dark:bg-${subject?.color || 'primary'}-900/30 dark:text-${subject?.color || 'primary'}-400`}>
                          {subject?.name || 'General'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-dark-700 dark:text-dark-300">{exam.year}</td>
                      <td className="px-4 py-3 text-sm text-dark-700 dark:text-dark-300">{exam.paper}</td>
                      <td className="px-4 py-3 text-sm text-dark-700 dark:text-dark-300">{exam.questions}</td>
                      <td className="px-4 py-3 text-sm text-dark-700 dark:text-dark-300">{exam.duration} min</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${exam.status === 'published' ? 'bg-secondary-100 text-secondary-700 dark:bg-secondary-900/30 dark:text-secondary-400' : 'bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-400'}`}>
                          {exam.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button variant="ghost" size="sm"><Eye className="w-4 h-4" /></Button>
                          <Button variant="ghost" size="sm"><Trash2 className="w-4 h-4 text-danger-600" /></Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <Card padding="large" className="w-full max-w-lg">
              <h2 className="text-xl font-bold text-dark-900 dark:text-dark-100 mb-4">Add GCE Exam</h2>
              <div className="space-y-4">
                <div>
                  <label className="label">Exam Title</label>
                  <input type="text" className="input" placeholder="e.g. GCE O/L Biology 2025" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Subject</label>
                    <select className="input">
                      <option>Select subject</option>
                      {SUBJECTS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="label">Year</label>
                    <input type="text" className="input" placeholder="2025" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Session</label>
                    <select className="input">
                      <option>June</option>
                      <option>November</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Paper</label>
                    <select className="input">
                      <option>Paper 1</option>
                      <option>Paper 2</option>
                      <option>Paper 3</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Questions</label>
                    <input type="number" className="input" placeholder="40" />
                  </div>
                  <div>
                    <label className="label">Duration (min)</label>
                    <input type="number" className="input" placeholder="60" />
                  </div>
                </div>
                <div>
                  <label className="label">Upload Questions (PDF)</label>
                  <div className="border-2 border-dashed border-dark-300 dark:border-dark-700 rounded-lg p-6 text-center">
                    <Upload className="w-8 h-8 text-dark-400 mx-auto mb-2" />
                    <p className="text-sm text-dark-500 dark:text-dark-400">Upload PDF file</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <Button variant="outline" fullWidth onClick={() => setShowCreateModal(false)}>Cancel</Button>
                <Button variant="primary" fullWidth onClick={() => { setShowCreateModal(false); alert('Exam added!'); }}>Add Exam</Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </StudentLayout>
  );
};

export default GCEContent;