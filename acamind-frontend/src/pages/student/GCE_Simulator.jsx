import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { Button } from '@/components/common/Button';
import Card from '@/components/common/Card';
import { SUBJECTS } from '@/utils/constants';
import { Moon, Sun, LogOut, ArrowLeft, Clock, AlertTriangle, CheckCircle, ChevronRight, BookOpen, Award, TrendingUp, Calendar, FileText, Timer, Eye, Download } from 'lucide-react';

// GCE Grade thresholds
const GCE_GRADES = [
  { min: 80, grade: 'A', label: 'Excellent', color: 'secondary' },
  { min: 70, grade: 'B', label: 'Very Good', color: 'primary' },
  { min: 60, grade: 'C', label: 'Good', color: 'accent' },
  { min: 50, grade: 'D', label: 'Average', color: 'warning' },
  { min: 40, grade: 'E', label: 'Pass', color: 'danger' },
  { min: 0, grade: 'F', label: 'Fail', color: 'danger' },
];

// Mock GCE exam data
const mockGCEExams = [
  {
    id: 1,
    subjectId: 'biology',
    title: 'GCE O/L Biology - Paper 1',
    year: '2025',
    session: 'June',
    duration: 60,
    questions: 40,
    type: 'multiple-choice',
    description: 'Objective questions covering cell biology, genetics, ecology, and human physiology.',
  },
  {
    id: 2,
    subjectId: 'chemistry',
    title: 'GCE O/L Chemistry - Paper 1',
    year: '2025',
    session: 'June',
    duration: 60,
    questions: 40,
    type: 'multiple-choice',
    description: 'Atomic structure, periodic table, chemical bonding, and stoichiometry.',
  },
  {
    id: 3,
    subjectId: 'pure-mathematics',
    title: 'GCE O/L Mathematics - Paper 1',
    year: '2025',
    session: 'June',
    duration: 90,
    questions: 50,
    type: 'multiple-choice',
    description: 'Algebra, geometry, trigonometry, and statistics.',
  },
  {
    id: 4,
    subjectId: 'physics',
    title: 'GCE O/L Physics - Paper 1',
    year: '2025',
    session: 'June',
    duration: 60,
    questions: 40,
    type: 'multiple-choice',
    description: 'Mechanics, waves, electricity, and modern physics.',
  },
  {
    id: 5,
    subjectId: 'english',
    title: 'GCE O/L English Language - Paper 1',
    year: '2025',
    session: 'June',
    duration: 90,
    questions: 60,
    type: 'multiple-choice',
    description: 'Grammar, comprehension, vocabulary, and essay writing.',
  },
];

// Mock exam questions
const mockExamQuestions = [
  { id: 1, question: 'Which organelle is responsible for protein synthesis?', options: [{ id: 'a', text: 'Nucleus' }, { id: 'b', text: 'Ribosome' }, { id: 'c', text: 'Mitochondria' }, { id: 'd', text: 'Golgi apparatus' }], correctAnswer: 'b' },
  { id: 2, question: 'What is the chemical formula for glucose?', options: [{ id: 'a', text: 'C6H12O6' }, { id: 'b', text: 'C12H22O11' }, { id: 'c', text: 'CH4O' }, { id: 'd', text: 'C2H5OH' }], correctAnswer: 'a' },
  { id: 3, question: 'Which gas is most abundant in Earth\'s atmosphere?', options: [{ id: 'a', text: 'Oxygen' }, { id: 'b', text: 'Carbon dioxide' }, { id: 'c', text: 'Nitrogen' }, { id: 'd', text: 'Hydrogen' }], correctAnswer: 'c' },
  { id: 4, question: 'What is the value of π (pi) to two decimal places?', options: [{ id: 'a', text: '3.12' }, { id: 'b', text: '3.14' }, { id: 'c', text: '3.16' }, { id: 'd', text: '3.18' }], correctAnswer: 'b' },
  { id: 5, question: 'In a right triangle, if sin(θ) = 3/5, what is cos(θ)?', options: [{ id: 'a', text: '3/5' }, { id: 'b', text: '4/5' }, { id: 'c', text: '5/4' }, { id: 'd', text: '5/3' }], correctAnswer: 'b' },
  { id: 6, question: 'What is the first law of thermodynamics?', options: [{ id: 'a', text: 'Energy cannot be created or destroyed' }, { id: 'b', text: 'Entropy always increases' }, { id: 'c', text: 'For every action there is a reaction' }, { id: 'd', text: 'Heat flows from cold to hot' }], correctAnswer: 'a' },
  { id: 7, question: 'Which of the following is a vector quantity?', options: [{ id: 'a', text: 'Mass' }, { id: 'b', text: 'Speed' }, { id: 'c', text: 'Velocity' }, { id: 'd', text: 'Temperature' }], correctAnswer: 'c' },
  { id: 8, question: 'What is the past participle of "go"?', options: [{ id: 'a', text: 'Went' }, { id: 'b', text: 'Gone' }, { id: 'c', text: 'Going' }, { id: 'd', text: 'Goes' }], correctAnswer: 'b' },
  { id: 9, question: 'Which sentence uses the correct form of "there/their/they\'re"?', options: [{ id: 'a', text: 'Their going to the market' }, { id: 'b', text: 'They\'re books are on the table' }, { id: 'c', text: 'There is a book on the table' }, { id: 'd', text: 'Their is no time left' }], correctAnswer: 'c' },
  { id: 10, question: 'What is the atomic number of Carbon?', options: [{ id: 'a', text: '4' }, { id: 'b', text: '6' }, { id: 'c', text: '8' }, { id: 'd', text: '12' }], correctAnswer: 'b' },
];

const GCE_Simulator = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedExam, setSelectedExam] = useState(null);
  const [examStarted, setExamStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [results, setResults] = useState(null);

  // Fetch exams
  useEffect(() => {
    const fetchExams = async () => {
      setLoading(true);
      // TODO: Replace with real API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setExams(mockGCEExams);
      setLoading(false);
    };
    fetchExams();
  }, []);

  // Timer
  useEffect(() => {
    let timer;
    if (examStarted && !examSubmitted && timeRemaining > 0) {
      timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            handleSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [examStarted, examSubmitted, timeRemaining]);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs > 0 ? hrs + ':' : ''}${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getPredictedGrade = (score) => {
    for (const grade of GCE_GRADES) {
      if (score >= grade.min) return grade;
    }
    return GCE_GRADES[GCE_GRADES.length - 1];
  };

  const handleStartExam = (exam) => {
    setSelectedExam(exam);
    setTimeRemaining(exam.duration * 60);
    setExamStarted(false);
    setExamSubmitted(false);
    setResults(null);
    setAnswers({});
    setCurrentQuestion(0);
  };

  const beginExam = () => {
    setExamStarted(true);
  };

  const handleAnswer = (questionId, optionId) => {
    setAnswers(prev => ({ ...prev, [questionId]: optionId }));
  };

  const handleSubmit = useCallback(() => {
    if (!selectedExam) return;
    
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    
    mockExamQuestions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) correct++;
      else if (answers[q.id]) wrong++;
      else unanswered++;
    });
    
    const score = Math.round((correct / mockExamQuestions.length) * 100);
    const grade = getPredictedGrade(score);
    const timeTaken = selectedExam.duration * 60 - timeRemaining;
    
    setResults({
      score,
      correct,
      wrong,
      unanswered,
      total: mockExamQuestions.length,
      grade,
      timeTaken,
      subject: selectedExam.subjectId,
    });
    
    setExamSubmitted(true);
  }, [selectedExam, answers, timeRemaining]);

  // Exam List View
  if (!selectedExam) {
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
          <div className="mb-8">
            <button 
              onClick={() => navigate('/dashboard')}
              className="inline-flex items-center gap-2 text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">Back to Dashboard</span>
            </button>
            
            <div className="flex items-center gap-4 mb-2">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">GCE Exam Simulator</h1>
                <p className="text-dark-500 dark:text-dark-400">Practice under real examination conditions</p>
              </div>
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <Card padding="normal" className="text-center">
              <FileText className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <p className="text-lg font-bold text-dark-900 dark:text-dark-100">Real Format</p>
              <p className="text-sm text-dark-500 dark:text-dark-400">Same structure as actual GCE</p>
            </Card>
            <Card padding="normal" className="text-center">
              <Timer className="w-8 h-8 text-accent-600 mx-auto mb-2" />
              <p className="text-lg font-bold text-dark-900 dark:text-dark-100">Timed Exams</p>
              <p className="text-sm text-dark-500 dark:text-dark-400">Strict time limits enforced</p>
            </Card>
            <Card padding="normal" className="text-center">
              <TrendingUp className="w-8 h-8 text-secondary-600 mx-auto mb-2" />
              <p className="text-lg font-bold text-dark-900 dark:text-dark-100">Grade Prediction</p>
              <p className="text-sm text-dark-500 dark:text-dark-400">Predict your GCE grade</p>
            </Card>
          </div>

          {/* Available Exams */}
          <h2 className="text-xl font-semibold text-dark-900 dark:text-dark-100 mb-4">Available Exams</h2>
          
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {exams.map((exam) => {
                const subject = SUBJECTS.find(s => s.id === exam.subjectId);
                
                return (
                  <Card key={exam.id} hover padding="large">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`px-3 py-1 rounded-full text-xs font-medium bg-${subject?.color || 'primary'}-100 text-${subject?.color || 'primary'}-700 dark:bg-${subject?.color || 'primary'}-900/30 dark:text-${subject?.color || 'primary'}-400`}>
                        {subject?.name || 'General'}
                      </div>
                      <span className="text-xs text-dark-500 dark:text-dark-400 bg-dark-100 dark:bg-dark-800 px-2 py-1 rounded">
                        {exam.year} {exam.session}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-2">
                      {exam.title}
                    </h3>
                    <p className="text-sm text-dark-500 dark:text-dark-400 mb-4">
                      {exam.description}
                    </p>
                    
                    <div className="flex items-center gap-4 mb-6 text-sm text-dark-600 dark:text-dark-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {exam.duration} minutes
                      </span>
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-4 h-4" />
                        {exam.questions} questions
                      </span>
                      <span className="flex items-center gap-1">
                        <FileText className="w-4 h-4" />
                        {exam.type}
                      </span>
                    </div>
                    
                    <Button variant="primary" fullWidth onClick={() => handleStartExam(exam)}>
                      Start Exam
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </Card>
                );
              })}
            </div>
          )}
        </main>
      </div>
    );
  }

  // Start Screen
  if (!examStarted && !examSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-50 dark:bg-dark-950 px-4">
        <Card padding="large" className="w-full max-w-lg">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-primary-600" />
            </div>
            <h1 className="text-2xl font-bold text-dark-900 dark:text-dark-100">{selectedExam.title}</h1>
            <p className="text-dark-500 dark:text-dark-400">{selectedExam.description}</p>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-dark-100 dark:bg-dark-800 rounded-lg p-3 text-center">
              <p className="text-xl font-bold text-dark-900 dark:text-dark-100">{selectedExam.questions}</p>
              <p className="text-xs text-dark-500 dark:text-dark-400">Questions</p>
            </div>
            <div className="bg-dark-100 dark:bg-dark-800 rounded-lg p-3 text-center">
              <p className="text-xl font-bold text-dark-900 dark:text-dark-100">{selectedExam.duration}</p>
              <p className="text-xs text-dark-500 dark:text-dark-400">Minutes</p>
            </div>
            <div className="bg-dark-100 dark:bg-dark-800 rounded-lg p-3 text-center">
              <p className="text-xl font-bold text-dark-900 dark:text-dark-100">GCE</p>
              <p className="text-xs text-dark-500 dark:text-dark-400">Format</p>
            </div>
          </div>

          <div className="bg-accent-50 dark:bg-accent-900/20 border border-accent-200 dark:border-accent-800 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-accent-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-accent-800 dark:text-accent-300 mb-1">Exam Rules</h3>
                <ul className="text-sm text-accent-700 dark:text-accent-400 space-y-1">
                  <li>• You have {selectedExam.duration} minutes to complete</li>
                  <li>• Timer cannot be paused once started</li>
                  <li>• All questions must be answered before time runs out</li>
                  <li>• Grade will be predicted based on GCE standards</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" fullWidth onClick={() => setSelectedExam(null)}>
              Cancel
            </Button>
            <Button variant="primary" fullWidth onClick={beginExam}>
              Begin Exam
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  // Results Screen
  if (examSubmitted && results) {
    return (
      <div className="min-h-screen bg-dark-50 dark:bg-dark-950 px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card padding="large" className="text-center mb-6">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 ${results.grade.color === 'secondary' ? 'bg-secondary-100 dark:bg-secondary-900/30' : results.grade.color === 'primary' ? 'bg-primary-100 dark:bg-primary-900/30' : results.grade.color === 'accent' ? 'bg-accent-100 dark:bg-accent-900/30' : 'bg-danger-100 dark:bg-danger-900/30'}`}>
              <span className={`text-4xl font-bold ${results.grade.color === 'secondary' ? 'text-secondary-600' : results.grade.color === 'primary' ? 'text-primary-600' : results.grade.color === 'accent' ? 'text-accent-600' : 'text-danger-600'}`}>
                {results.grade.grade}
              </span>
            </div>
            
            <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100 mb-2">Exam Complete!</h1>
            <p className="text-lg text-dark-600 dark:text-dark-400 mb-2">
              Predicted Grade: <span className="font-bold">{results.grade.grade}</span> ({results.grade.label})
            </p>
            <p className="text-sm text-dark-500 dark:text-dark-400 mb-6">
              {selectedExam.title}
            </p>
            
            <div className="text-6xl font-bold mb-2 ${results.grade.color === 'secondary' ? 'text-secondary-600' : results.grade.color === 'primary' ? 'text-primary-600' : results.grade.color === 'accent' ? 'text-accent-600' : 'text-danger-600'}">
              {results.score}%
            </div>
            <p className="text-sm text-dark-500 dark:text-dark-400 mb-8">
              {results.score >= 80 ? 'Excellent performance!' : results.score >= 60 ? 'Good job, keep improving!' : 'You need more practice.'}
            </p>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              <div className="bg-dark-100 dark:bg-dark-800 rounded-lg p-3">
                <p className="text-xl font-bold text-secondary-600">{results.correct}</p>
                <p className="text-xs text-dark-500 dark:text-dark-400">Correct</p>
              </div>
              <div className="bg-dark-100 dark:bg-dark-800 rounded-lg p-3">
                <p className="text-xl font-bold text-danger-600">{results.wrong}</p>
                <p className="text-xs text-dark-500 dark:text-dark-400">Wrong</p>
              </div>
              <div className="bg-dark-100 dark:bg-dark-800 rounded-lg p-3">
                <p className="text-xl font-bold text-dark-600">{results.unanswered}</p>
                <p className="text-xs text-dark-500 dark:text-dark-400">Unanswered</p>
              </div>
              <div className="bg-dark-100 dark:bg-dark-800 rounded-lg p-3">
                <p className="text-xl font-bold text-primary-600">{formatTime(results.timeTaken)}</p>
                <p className="text-xs text-dark-500 dark:text-dark-400">Time Used</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button variant="outline" fullWidth onClick={() => setSelectedExam(null)}>
                Back to Exams
              </Button>
              <Button variant="primary" fullWidth onClick={() => alert('Review feature coming soon!')}>
                <Eye className="w-4 h-4" />
                Review Answers
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // Exam Interface
  const question = mockExamQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / mockExamQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      {/* Header */}
      <header className="bg-white dark:bg-dark-900 border-b border-dark-200 dark:border-dark-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-dark-900 dark:text-dark-100 truncate max-w-[200px] sm:max-w-md">
                {selectedExam.title}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${timeRemaining < 300 ? 'bg-danger-50 text-danger-700 dark:bg-danger-900/30 dark:text-danger-400' : 'bg-dark-100 text-dark-700 dark:bg-dark-800 dark:text-dark-300'}`}>
                <Clock className="w-4 h-4" />
                <span className="font-mono font-bold text-sm">{formatTime(timeRemaining)}</span>
              </div>
            </div>
          </div>
          <div className="w-full bg-dark-200 dark:bg-dark-700 h-1">
            <div className="bg-primary-600 h-1 transition-all" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card padding="large">
          <div className="flex items-center justify-between mb-6">
            <span className="text-sm font-medium text-dark-500 dark:text-dark-400">
              Question {currentQuestion + 1} of {mockExamQuestions.length}
            </span>
            <span className="text-sm font-medium text-dark-500 dark:text-dark-400">
              {selectedExam.subjectId}
            </span>
          </div>

          <h2 className="text-xl font-semibold text-dark-900 dark:text-dark-100 mb-8">
            {question.question}
          </h2>

          <div className="space-y-3">
            {question.options.map((option) => {
              const isSelected = answers[question.id] === option.id;
              return (
                <button
                  key={option.id}
                  onClick={() => handleAnswer(question.id, option.id)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${isSelected ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-dark-200 dark:border-dark-700 hover:border-primary-300'}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-bold ${isSelected ? 'border-primary-500 bg-primary-500 text-white' : 'border-dark-300 text-dark-500'}`}>
                      {option.id.toUpperCase()}
                    </div>
                    <span className={isSelected ? 'text-primary-700 dark:text-primary-300 font-medium' : 'text-dark-700 dark:text-dark-300'}>
                      {option.text}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between mt-8 pt-6 border-t border-dark-200 dark:border-dark-700">
            <Button
              variant="outline"
              onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
              disabled={currentQuestion === 0}
            >
              Previous
            </Button>
            
            {currentQuestion === mockExamQuestions.length - 1 ? (
              <Button variant="primary" onClick={() => {
                if (window.confirm('Submit exam?')) handleSubmit();
              }}>
                Submit Exam
              </Button>
            ) : (
              <Button variant="primary" onClick={() => setCurrentQuestion(prev => prev + 1)}>
                Next
              </Button>
            )}
          </div>
        </Card>
      </main>
    </div>
  );
};

export default GCE_Simulator;