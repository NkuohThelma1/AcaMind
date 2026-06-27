import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import Card from '@/components/common/Card';
import { SUBJECTS } from '@/utils/constants';
import { ArrowLeft, Plus, Edit2, Trash2, Upload, FileText, Video, Link, Eye, ChevronRight } from 'lucide-react';
import StudentLayout from '@/components/layout/StudentLayout';

const mockLessons = [
  { id: 1, title: 'Introduction to Cell Biology', subjectId: 'biology', type: 'video', duration: '45 min', status: 'published', createdAt: '2026-06-01', views: 245 },
  { id: 2, title: 'Cell Structure and Function', subjectId: 'biology', type: 'video', duration: '60 min', status: 'published', createdAt: '2026-06-02', views: 198 },
  { id: 3, title: 'Atomic Structure', subjectId: 'chemistry', type: 'text', duration: '40 min', status: 'published', createdAt: '2026-06-03', views: 312 },
  { id: 4, title: 'Algebraic Expressions', subjectId: 'pure-mathematics', type: 'video', duration: '45 min', status: 'draft', createdAt: '2026-06-04', views: 0 },
  { id: 5, title: 'Newton\'s Laws of Motion', subjectId: 'physics', type: 'video', duration: '55 min', status: 'published', createdAt: '2026-06-05', views: 156 },
];

const Lessons = () => {
  const navigate = useNavigate();
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    const load = async () => {
      await new Promise(r => setTimeout(r, 500));
      setLessons(mockLessons);
      setLoading(false);
    };
    load();
  }, []);

  const getTypeIcon = (type) => {
    return type === 'video' ? <Video className="w-4 h-4" /> : <FileText className="w-4 h-4" />;
  };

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
              <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">Manage Lessons</h1>
              <p className="text-dark-500 dark:text-dark-400">Upload and organize learning materials</p>
            </div>
            <Button variant="primary" onClick={() => setShowCreateModal(true)}>
              <Plus className="w-4 h-4" />
              Add Lesson
            </Button>
          </div>
        </div>

        <Card padding="none" className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-dark-50 dark:bg-dark-800/50 border-b border-dark-200 dark:border-dark-700">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Lesson</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Subject</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Type</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Duration</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Views</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Status</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-dark-700 dark:text-dark-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {lessons.map((lesson) => {
                  const subject = SUBJECTS.find(s => s.id === lesson.subjectId);
                  return (
                    <tr key={lesson.id} className="border-b border-dark-200 dark:border-dark-700 hover:bg-dark-50 dark:hover:bg-dark-800/50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                            {getTypeIcon(lesson.type)}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-dark-900 dark:text-dark-100">{lesson.title}</p>
                            <p className="text-xs text-dark-500 dark:text-dark-400">Added {lesson.createdAt}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded text-xs font-medium bg-${subject?.color || 'primary'}-100 text-${subject?.color || 'primary'}-700 dark:bg-${subject?.color || 'primary'}-900/30 dark:text-${subject?.color || 'primary'}-400`}>
                          {subject?.name || 'General'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-dark-700 dark:text-dark-300 capitalize">{lesson.type}</td>
                      <td className="px-4 py-3 text-sm text-dark-700 dark:text-dark-300">{lesson.duration}</td>
                      <td className="px-4 py-3 text-sm text-dark-700 dark:text-dark-300">{lesson.views}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${lesson.status === 'published' ? 'bg-secondary-100 text-secondary-700 dark:bg-secondary-900/30 dark:text-secondary-400' : 'bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-400'}`}>
                          {lesson.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button variant="ghost" size="sm"><Eye className="w-4 h-4" /></Button>
                          <Button variant="ghost" size="sm"><Edit2 className="w-4 h-4" /></Button>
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
              <h2 className="text-xl font-bold text-dark-900 dark:text-dark-100 mb-4">Add New Lesson</h2>
              <div className="space-y-4">
                <div>
                  <label className="label">Lesson Title</label>
                  <input type="text" className="input" placeholder="Enter lesson title" />
                </div>
                <div>
                  <label className="label">Subject</label>
                  <select className="input">
                    <option>Select subject</option>
                    {SUBJECTS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Type</label>
                    <select className="input">
                      <option>Video</option>
                      <option>Text</option>
                      <option>PDF</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Duration</label>
                    <input type="text" className="input" placeholder="45 min" />
                  </div>
                </div>
                <div>
                  <label className="label">Content</label>
                  <div className="border-2 border-dashed border-dark-300 dark:border-dark-700 rounded-lg p-8 text-center">
                    <Upload className="w-8 h-8 text-dark-400 mx-auto mb-2" />
                    <p className="text-sm text-dark-500 dark:text-dark-400">Drag & drop or click to upload</p>
                    <p className="text-xs text-dark-400 mt-1">Supports: MP4, PDF, DOCX</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <Button variant="outline" fullWidth onClick={() => setShowCreateModal(false)}>Cancel</Button>
                <Button variant="primary" fullWidth onClick={() => { setShowCreateModal(false); alert('Lesson added!'); }}>Add Lesson</Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </StudentLayout>
  );
};

export default Lessons;