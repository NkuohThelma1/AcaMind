import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import Card from '@/components/common/Card';
import { SUBJECTS } from '@/utils/constants';
import { ArrowLeft, Plus, Edit2, Trash2, BookOpen, Upload, FileText, Image, ChevronRight, CheckCircle } from 'lucide-react';
import StudentLayout from '@/components/layout/StudentLayout';

const mockSubjects = [
  { id: 'biology', name: 'Biology', lessons: 24, quizzes: 8, students: 145, color: 'secondary', icon: 'Dna' },
  { id: 'chemistry', name: 'Chemistry', lessons: 20, quizzes: 6, students: 132, color: 'danger', icon: 'FlaskConical' },
  { id: 'pure-mathematics', name: 'Pure Mathematics', lessons: 30, quizzes: 10, students: 200, color: 'primary', icon: 'Calculator' },
  { id: 'further-mathematics', name: 'Further Mathematics', lessons: 28, quizzes: 9, students: 85, color: 'primary', icon: 'Sigma' },
  { id: 'physics', name: 'Physics', lessons: 22, quizzes: 7, students: 118, color: 'accent', icon: 'Atom' },
  { id: 'computer-science', name: 'Computer Science', lessons: 18, quizzes: 5, students: 95, color: 'primary', icon: 'Monitor' },
  { id: 'ict', name: 'ICT', lessons: 15, quizzes: 4, students: 78, color: 'secondary', icon: 'Wifi' },
  { id: 'food-science', name: 'Food Science', lessons: 12, quizzes: 3, students: 45, color: 'accent', icon: 'Apple' },
  { id: 'geology', name: 'Geology', lessons: 16, quizzes: 4, students: 38, color: 'danger', icon: 'Mountain' },
  { id: 'english', name: 'English Language', lessons: 25, quizzes: 8, students: 220, color: 'primary', icon: 'BookOpen' },
];

const Subjects = () => {
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    const load = async () => {
      await new Promise(r => setTimeout(r, 500));
      setSubjects(mockSubjects);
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
              <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">Manage Subjects</h1>
              <p className="text-dark-500 dark:text-dark-400">Create and organize learning subjects</p>
            </div>
            <Button variant="primary" onClick={() => setShowCreateModal(true)}>
              <Plus className="w-4 h-4" />
              Add Subject
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {subjects.map((subject) => (
            <Card key={subject.id} hover padding="large" className="cursor-pointer group">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl bg-${subject.color}-100 dark:bg-${subject.color}-900/30 flex items-center justify-center`}>
                  <BookOpen className={`w-6 h-6 text-${subject.color}-600`} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-100">{subject.name}</h3>
                  <span className="text-xs text-dark-500 dark:text-dark-400">{subject.students} students</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                <div className="bg-dark-50 dark:bg-dark-800/50 rounded-lg p-2">
                  <p className="text-lg font-bold text-dark-900 dark:text-dark-100">{subject.lessons}</p>
                  <p className="text-xs text-dark-500 dark:text-dark-400">Lessons</p>
                </div>
                <div className="bg-dark-50 dark:bg-dark-800/50 rounded-lg p-2">
                  <p className="text-lg font-bold text-dark-900 dark:text-dark-100">{subject.quizzes}</p>
                  <p className="text-xs text-dark-500 dark:text-dark-400">Quizzes</p>
                </div>
                <div className="bg-dark-50 dark:bg-dark-800/50 rounded-lg p-2">
                  <p className="text-lg font-bold text-dark-900 dark:text-dark-100">{subject.students}</p>
                  <p className="text-xs text-dark-500 dark:text-dark-400">Students</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="ghost" size="sm" fullWidth onClick={() => alert(`Edit ${subject.name}`)}>
                  <Edit2 className="w-4 h-4" />
                  Edit
                </Button>
                <Button variant="ghost" size="sm" fullWidth onClick={() => alert(`Lessons for ${subject.name}`)}>
                  <FileText className="w-4 h-4" />
                  Lessons
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <Card padding="large" className="w-full max-w-md">
              <h2 className="text-xl font-bold text-dark-900 dark:text-dark-100 mb-4">Add New Subject</h2>
              <div className="space-y-4">
                <div>
                  <label className="label">Subject Name</label>
                  <input type="text" className="input" placeholder="Enter subject name" />
                </div>
                <div>
                  <label className="label">Description</label>
                  <textarea className="input" rows={3} placeholder="Subject description..."></textarea>
                </div>
                <div>
                  <label className="label">Subject Icon</label>
                  <div className="flex gap-2">
                    <button className="p-3 rounded-lg border-2 border-primary-500 bg-primary-50"><BookOpen className="w-5 h-5 text-primary-600" /></button>
                    <button className="p-3 rounded-lg border-2 border-dark-200 dark:border-dark-700"><Image className="w-5 h-5 text-dark-400" /></button>
                    <button className="p-3 rounded-lg border-2 border-dark-200 dark:border-dark-700"><Upload className="w-5 h-5 text-dark-400" /></button>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <Button variant="outline" fullWidth onClick={() => setShowCreateModal(false)}>Cancel</Button>
                <Button variant="primary" fullWidth onClick={() => { setShowCreateModal(false); alert('Subject created!'); }}>Create Subject</Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </StudentLayout>
  );
};

export default Subjects;