import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Card from '@/components/common/Card';
import api from '@/services/api';
import { ArrowLeft, BookOpen, Clock, ChevronRight, PlayCircle, FileText, Headphones, FileDown } from 'lucide-react';
import StudentLayout from '@/components/layout/StudentLayout';

const Lessons = () => {
  const { subjectId } = useParams();
  const navigate = useNavigate();
  const [subject, setSubject] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError('');
      try {
        const [subjectResp, lessonsResp] = await Promise.all([
          api.get(`/subjects/${subjectId}`),
          api.get(`/subjects/${subjectId}/lessons`),
        ]);
        setSubject(subjectResp.data);
        setLessons(Array.isArray(lessonsResp.data) ? lessonsResp.data : []);
      } catch (e) {
        console.error(e);
        if (e.response?.status === 404) {
          setSubject(null);
        } else {
          setError('Failed to load lessons. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [subjectId]);

  const getLessonIcon = (type) => {
    switch (type) {
      case 'video': return <PlayCircle className="w-5 h-5" />;
      case 'pdf': return <FileDown className="w-5 h-5" />;
      case 'audio': return <Headphones className="w-5 h-5" />;
      case 'text':
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const getLessonColor = (type) => {
    switch (type) {
      case 'video': return 'text-primary-600 bg-primary-100 dark:bg-primary-900/30';
      case 'pdf': return 'text-danger-600 bg-danger-100 dark:bg-danger-900/30';
      case 'audio': return 'text-secondary-600 bg-secondary-100 dark:bg-secondary-900/30';
      case 'text':
      default: return 'text-accent-600 bg-accent-100 dark:bg-accent-900/30';
    }
  };

  const formatType = (type) => {
    switch (type) {
      case 'video': return 'Video';
      case 'pdf': return 'PDF';
      case 'audio': return 'Audio';
      case 'text':
      default: return 'Reading';
    }
  };

  if (loading) {
    return (
      <StudentLayout>
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
        </div>
      </StudentLayout>
    );
  }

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
              <div className="flex items-center gap-2">
                <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">{subject.name}</h1>
                {subject.code && (
                  <span className="text-sm font-mono text-dark-400 dark:text-dark-500">{subject.code}</span>
                )}
              </div>
              <p className="text-dark-500 dark:text-dark-400">{lessons.length} lessons available</p>
            </div>
          </div>
        </div>

        {error ? (
          <Card padding="large" className="mb-6 border border-danger-300 bg-danger-50/30 text-danger-900 dark:text-danger-100">
            <div className="font-semibold">{error}</div>
          </Card>
        ) : null}

        <div className="space-y-4">
          {lessons.map((lesson, index) => (
            <Card key={lesson.id} hover padding="normal" className="cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-dark-100 dark:bg-dark-800 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-dark-600 dark:text-dark-400">{index + 1}</span>
                </div>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${getLessonColor(lesson.type)}`}>
                  {getLessonIcon(lesson.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-semibold truncate text-dark-900 dark:text-dark-100">
                    {lesson.title}
                  </h3>
                  <div className="flex items-center gap-3 mt-1">
                    {lesson.duration ? (
                      <span className="flex items-center gap-1 text-xs text-dark-500 dark:text-dark-400">
                        <Clock className="w-3 h-3" />
                        {lesson.duration} min
                      </span>
                    ) : null}
                    <span className="text-xs px-2 py-0.5 rounded-full bg-dark-100 text-dark-600 dark:bg-dark-800 dark:text-dark-400">
                      {formatType(lesson.type)}
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-dark-400 shrink-0" />
              </div>
            </Card>
          ))}
        </div>

        {lessons.length === 0 && !error && (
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
