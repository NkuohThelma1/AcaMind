import Card from '@/components/common/Card';
import api from '@/services/api';
import {
  Apple, ArrowRight, Atom, BookOpen, Calculator, Dna, FlaskConical,
  Globe, Landmark, Languages, Monitor, Mountain, Scale, Sigma,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentLayout from '@/components/layout/StudentLayout';

// Static (non-interpolated) class sets so Tailwind's JIT can compile them.
const categoryStyles = {
  Science: { icon: FlaskConical, badge: 'bg-secondary-100 text-secondary-700 dark:bg-secondary-900/30 dark:text-secondary-400', tile: 'bg-secondary-100 dark:bg-secondary-900/30', text: 'text-secondary-600' },
  Math: { icon: Sigma, badge: 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400', tile: 'bg-primary-100 dark:bg-primary-900/30', text: 'text-primary-600' },
  Core: { icon: Calculator, badge: 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400', tile: 'bg-primary-100 dark:bg-primary-900/30', text: 'text-primary-600' },
  Arts: { icon: Landmark, badge: 'bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-400', tile: 'bg-accent-100 dark:bg-accent-900/30', text: 'text-accent-600' },
  Language: { icon: Languages, badge: 'bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-400', tile: 'bg-accent-100 dark:bg-accent-900/30', text: 'text-accent-600' },
  'Social Science': { icon: Scale, badge: 'bg-danger-100 text-danger-700 dark:bg-danger-900/30 dark:text-danger-400', tile: 'bg-danger-100 dark:bg-danger-900/30', text: 'text-danger-600' },
  Vocational: { icon: Apple, badge: 'bg-danger-100 text-danger-700 dark:bg-danger-900/30 dark:text-danger-400', tile: 'bg-danger-100 dark:bg-danger-900/30', text: 'text-danger-600' },
  Mixed: { icon: Globe, badge: 'bg-secondary-100 text-secondary-700 dark:bg-secondary-900/30 dark:text-secondary-400', tile: 'bg-secondary-100 dark:bg-secondary-900/30', text: 'text-secondary-600' },
  Tech: { icon: Monitor, badge: 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400', tile: 'bg-primary-100 dark:bg-primary-900/30', text: 'text-primary-600' },
};

const defaultStyle = { icon: BookOpen, badge: 'bg-dark-100 text-dark-700 dark:bg-dark-800 dark:text-dark-400', tile: 'bg-dark-100 dark:bg-dark-800', text: 'text-dark-600' };

// A few subject-name overrides for nicer icons.
const nameIconOverrides = {
  Biology: Dna,
  Physics: Atom,
  Geology: Mountain,
  Mathematics: Sigma,
};

const getStyle = (subject) => categoryStyles[subject.category] || defaultStyle;

const LEVELS = [
  { value: 'all', label: 'All Levels' },
  { value: 'O_LEVEL', label: 'O-Level' },
  { value: 'A_LEVEL', label: 'A-Level' },
];

const Subjects = () => {
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [level, setLevel] = useState('all');

  useEffect(() => {
    const fetchSubjects = async () => {
      setLoading(true);
      setError('');
      try {
        const resp = await api.get('/subjects');
        setSubjects(Array.isArray(resp.data) ? resp.data : []);
      } catch (e) {
        console.error(e);
        setSubjects([]);
        setError('Failed to load subjects. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchSubjects();
  }, []);

  const filtered = useMemo(
    () => (level === 'all' ? subjects : subjects.filter((s) => s.level === level)),
    [subjects, level],
  );

  return (
    <StudentLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">My Subjects</h1>
            <p className="text-dark-500 dark:text-dark-400 mt-2">Select a subject to start learning</p>
          </div>
          <div className="flex gap-2">
            {LEVELS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setLevel(opt.value)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  level === opt.value
                    ? 'bg-primary-600 text-white'
                    : 'bg-dark-100 text-dark-600 dark:bg-dark-800 dark:text-dark-400 hover:bg-dark-200 dark:hover:bg-dark-700'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {error ? (
          <Card padding="large" className="mb-6 border border-danger-300 bg-danger-50/30 text-danger-900 dark:text-danger-100">
            <div className="font-semibold">{error}</div>
          </Card>
        ) : null}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((subject) => {
                const style = getStyle(subject);
                const IconComponent = nameIconOverrides[subject.name] || style.icon;
                return (
                  <Card
                    key={subject.id}
                    hover
                    padding="large"
                    className="cursor-pointer group"
                    onClick={() => navigate(`/lessons/${subject.id}`)}
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className={`w-16 h-16 rounded-2xl ${style.tile} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <IconComponent className={`w-8 h-8 ${style.text}`} />
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-mono text-dark-400 dark:text-dark-500">{subject.code}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${style.badge}`}>
                          {subject.category}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-2">{subject.name}</h3>
                      <p className="text-sm text-dark-500 dark:text-dark-400 mb-4">
                        {subject.lessons_count ?? 0} lessons · {subject.quizzes_count ?? 0} quizzes
                      </p>
                      <div className={`flex items-center gap-2 ${style.text} font-medium text-sm group-hover:gap-3 transition-all`}>
                        <span>Start Learning</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            {filtered.length === 0 ? (
              <Card padding="large" className="text-center py-12 mt-6">
                <BookOpen className="w-12 h-12 text-dark-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-2">No Subjects Found</h3>
                <p className="text-dark-500 dark:text-dark-400">Try selecting a different level.</p>
              </Card>
            ) : (
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <Card padding="normal">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-primary-600">{subjects.length}</p>
                    <p className="text-sm text-dark-500 dark:text-dark-400">Total Subjects</p>
                  </div>
                </Card>
                <Card padding="normal">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-secondary-600">{subjects.filter((s) => s.level === 'O_LEVEL').length}</p>
                    <p className="text-sm text-dark-500 dark:text-dark-400">O-Level Subjects</p>
                  </div>
                </Card>
                <Card padding="normal">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-accent-600">{subjects.filter((s) => s.level === 'A_LEVEL').length}</p>
                    <p className="text-sm text-dark-500 dark:text-dark-400">A-Level Subjects</p>
                  </div>
                </Card>
              </div>
            )}
          </>
        )}
      </div>
    </StudentLayout>
  );
};

export default Subjects;
