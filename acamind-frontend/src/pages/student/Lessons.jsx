import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Card from '@/components/common/Card';
import { SUBJECTS } from '@/utils/constants';
import { ArrowLeft, BookOpen, Clock, ChevronRight, PlayCircle, FileText, CheckCircle } from 'lucide-react';
import StudentLayout from '@/components/layout/StudentLayout';

const mockLessons = {
  biology: [
    { id: 1, title: 'Introduction to Cell Biology', duration: '45 min', type: 'video', completed: true },
    { id: 2, title: 'Cell Structure and Function', duration: '60 min', type: 'video', completed: false },
    { id: 3, title: 'Cell Division - Mitosis', duration: '50 min', type: 'video', completed: false },
    { id: 4, title: 'Cell Division - Meiosis', duration: '55 min', type: 'text', completed: false },
    { id: 5, title: 'Practice Quiz: Cell Biology', duration: '20 min', type: 'quiz', completed: false },
  ],
  chemistry: [
    { id: 1, title: 'Atomic Structure', duration: '40 min', type: 'video', completed: false },
    { id: 2, title: 'Periodic Table', duration: '35 min', type: 'video', completed: false },
    { id: 3, title: 'Chemical Bonding', duration: '50 min', type: 'text', completed: false },
    { id: 4, title: 'Stoichiometry', duration: '60 min', type: 'video', completed: false },
    { id: 5, title: 'Practice Quiz: Atomic Structure', duration: '20 min', type: 'quiz', completed: false },
  ],
  'pure-mathematics': [
    { id: 1, title: 'Algebraic Expressions', duration: '45 min', type: 'video', completed: false },
    { id: 2, title: 'Quadratic Equations', duration: '50 min', type: 'video', completed: false },
    { id: 3, title: 'Functions and Graphs', duration: '60 min', type: 'text', completed: false },
    { id: 4, title: 'Trigonometry Basics', duration: '55 min', type: 'video', completed: false },
    { id: 5, title: 'Practice Quiz: Algebra', duration: '25 min', type: 'quiz', completed: false },
  ],
  'further-mathematics': [
    { id: 1, title: 'Complex Numbers', duration: '50 min', type: 'video', completed: false },
    { id: 2, title: 'Matrices and Determinants', duration: '60 min', type: 'video', completed: false },
    { id: 3, title: 'Differential Equations', duration: '70 min', type: 'text', completed: false },
    { id: 4, title: 'Mechanics - Forces', duration: '55 min', type: 'video', completed: false },
    { id: 5, title: 'Practice Quiz: Complex Numbers', duration: '25 min', type: 'quiz', completed: false },
  ],
  physics: [
    { id: 1, title: 'Measurements and Units', duration: '40 min', type: 'video', completed: false },
    { id: 2, title: 'Kinematics', duration: '55 min', type: 'video', completed: false },
    { id: 3, title: 'Dynamics - Newton\'s Laws', duration: '60 min', type: 'text', completed: false },
    { id: 4, title: 'Energy and Work', duration: '50 min', type: 'video', completed: false },
    { id: 5, title: 'Practice Quiz: Mechanics', duration: '20 min', type: 'quiz', completed: false },
  ],
  'computer-science': [
    { id: 1, title: 'Introduction to Programming', duration: '45 min', type: 'video', completed: false },
    { id: 2, title: 'Data Types and Variables', duration: '40 min', type: 'video', completed: false },
    { id: 3, title: 'Control Structures', duration: '55 min', type: 'text', completed: false },
    { id: 4, title: 'Functions and Procedures', duration: '60 min', type: 'video', completed: false },
    { id: 5, title: 'Practice Quiz: Programming Basics', duration: '20 min', type: 'quiz', completed: false },
  ],
  ict: [
    { id: 1, title: 'Computer Systems', duration: '40 min', type: 'video', completed: false },
    { id: 2, title: 'Data and Information', duration: '45 min', type: 'video', completed: false },
    { id: 3, title: 'Networks and Internet', duration: '55 min', type: 'text', completed: false },
    { id: 4, title: 'Cybersecurity Basics', duration: '50 min', type: 'video', completed: false },
    { id: 5, title: 'Practice Quiz: ICT Fundamentals', duration: '20 min', type: 'quiz', completed: false },
  ],
  'food-science': [
    { id: 1, title: 'Nutrition Basics', duration: '45 min', type: 'video', completed: false },
    { id: 2, title: 'Food Preservation', duration: '50 min', type: 'video', completed: false },
    { id: 3, title: 'Food Safety and Hygiene', duration: '40 min', type: 'text', completed: false },
    { id: 4, title: 'Meal Planning', duration: '55 min', type: 'video', completed: false },
    { id: 5, title: 'Practice Quiz: Nutrition', duration: '20 min', type: 'quiz', completed: false },
  ],
  geology: [
    { id: 1, title: 'Earth Structure', duration: '45 min', type: 'video', completed: false },
    { id: 2, title: 'Rocks and Minerals', duration: '55 min', type: 'video', completed: false },
    { id: 3, title: 'Plate Tectonics', duration: '60 min', type: 'text', completed: false },
    { id: 4, title: 'Weathering and Erosion', duration: '50 min', type: 'video', completed: false },
    { id: 5, title: 'Practice Quiz: Earth Science', duration: '20 min', type: 'quiz', completed: false },
  ],
  english: [
    { id: 1, title: 'Grammar - Parts of Speech', duration: '45 min', type: 'video', completed: false },
    { id: 2, title: 'Essay Writing Techniques', duration: '60 min', type: 'text', completed: false },
    { id: 3, title: 'Comprehension Skills', duration: '55 min', type: 'video', completed: false },
    { id: 4, title: 'Literature - Poetry Analysis', duration: '50 min', type: 'video', completed: false },
    { id: 5, title: 'Practice Quiz: Grammar', duration: '25 min', type: 'quiz', completed: false },
  ],
};

const Lessons = () => {
  const { subjectId } = useParams();
  const navigate = useNavigate();
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  const subject = SUBJECTS.find(s => s.id === subjectId);

  useEffect(() => {
    const fetchLessons = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      const subjectLessons = mockLessons[subjectId] || [];
      setLessons(subjectLessons);
      const completed = subjectLessons.filter(l => l.completed).length;
      const total = subjectLessons.length;
      setProgress(total > 0 ? Math.round((completed / total) * 100) : 0);
      setLoading(false);
    };
    fetchLessons();
  }, [subjectId]);

  const getLessonIcon = (type) => {
    switch (type) {
      case 'video': return <PlayCircle className="w-5 h-5" />;
      case 'text': return <FileText className="w-5 h-5" />;
      case 'quiz': return <CheckCircle className="w-5 h-5" />;
      default: return <BookOpen className="w-5 h-5" />;
    }
  };

  const getLessonColor = (type) => {
    switch (type) {
      case 'video': return 'text-primary-600 bg-primary-100 dark:bg-primary-900/30';
      case 'text': return 'text-accent-600 bg-accent-100 dark:bg-accent-900/30';
      case 'quiz': return 'text-secondary-600 bg-secondary-100 dark:bg-secondary-900/30';
      default: return 'text-dark-600 bg-dark-100 dark:bg-dark-800';
    }
  };

  if (!subject) {
    return (
      <StudentLayout>
        <div className="p-4 sm:p-6 lg:p-8 flex items-center justify-center h-screen">
          <Card padding="large" className="text-center">
            <h2 className="text-xl font-bold text-dark-900 dark:text-dark-100 mb-2">Subject Not Found</h2>
            <p className="text-dark-500 dark:text-dark-400 mb-4">The subject you're looking for doesn't exist.</p>
            <button className="btn-primary" onClick={() => navigate('/subjects')}>Back to Subjects</button>
          </Card>
        </div>
      </StudentLayout>
    );
  }

  return (
    <StudentLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <button 
            onClick={() => navigate('/subjects')}
            className="inline-flex items-center gap-2 text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to Subjects</span>
          </button>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">{subject.name}</h1>
              <p className="text-dark-500 dark:text-dark-400">{lessons.length} lessons available</p>
            </div>
          </div>

          <div className="bg-white dark:bg-dark-900 rounded-lg p-4 border border-dark-200 dark:border-dark-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-dark-700 dark:text-dark-300">Your Progress</span>
              <span className="text-sm font-bold text-primary-600">{progress}%</span>
            </div>
            <div className="w-full bg-dark-200 dark:bg-dark-700 rounded-full h-2.5">
              <div className="bg-primary-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="text-xs text-dark-500 dark:text-dark-400 mt-2">
              {lessons.filter(l => l.completed).length} of {lessons.length} lessons completed
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
          </div>
        ) : (
          <div className="space-y-4">
            {lessons.map((lesson, index) => (
              <Card key={lesson.id} hover padding="normal" className={`cursor-pointer ${lesson.completed ? 'border-secondary-300 dark:border-secondary-700' : ''}`}>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-dark-100 dark:bg-dark-800 flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold text-dark-600 dark:text-dark-400">{index + 1}</span>
                  </div>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${getLessonColor(lesson.type)}`}>
                    {getLessonIcon(lesson.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className={`text-base font-semibold truncate ${lesson.completed ? 'text-secondary-700 dark:text-secondary-400' : 'text-dark-900 dark:text-dark-100'}`}>
                      {lesson.title}
                    </h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1 text-xs text-dark-500 dark:text-dark-400">
                        <Clock className="w-3 h-3" />
                        {lesson.duration}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${lesson.type === 'video' ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400' : lesson.type === 'text' ? 'bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-400' : 'bg-secondary-100 text-secondary-700 dark:bg-secondary-900/30 dark:text-secondary-400'}`}>
                        {lesson.type === 'video' ? 'Video' : lesson.type === 'text' ? 'Reading' : 'Quiz'}
                      </span>
                      {lesson.completed && (
                        <span className="flex items-center gap-1 text-xs text-secondary-600">
                          <CheckCircle className="w-3 h-3" />
                          Completed
                        </span>
                      )}
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-dark-400 shrink-0" />
                </div>
              </Card>
            ))}
          </div>
        )}

        {!loading && lessons.length === 0 && (
          <Card padding="large" className="text-center py-12">
            <BookOpen className="w-12 h-12 text-dark-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-2">No Lessons Yet</h3>
            <p className="text-dark-500 dark:text-dark-400">Lessons for this subject will be available soon.</p>
          </Card>
        )}
      </div>
    </StudentLayout>
  );
};

export default Lessons;