import { Button } from '@/components/common/Button';
import Card from '@/components/common/Card';
import Input from '@/components/common/Input';
import StudentLayout from '@/components/layout/StudentLayout';
import api from '@/services/api';
import { SUBJECTS } from '@/utils/constants';
import { ArrowLeft, ChevronDown, ChevronUp, Copy, Edit2, Eye, Filter, Plus, Search, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Quizzes = () => {
  const navigate = useNavigate();
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState('created_at');
  const [sortDirection, setSortDirection] = useState('desc');
  const [selectedQuizzes, setSelectedQuizzes] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    const loadQuizzes = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await api.get('/quizzes');
        setQuizzes(response.data || []);
      } catch (err) {
        console.error('Load quizzes error:', err);
        setError('Unable to load quizzes. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    loadQuizzes();
  }, []);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString();
  };

  const getQuizStatus = (quiz) => {
    return quiz.is_active ? 'published' : 'draft';
  };

  const filteredQuizzes = quizzes
    .filter(q => 
      q.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      let aVal, bVal;
      if (sortField === 'title') {
        aVal = a.title;
        bVal = b.title;
      } else if (sortField === 'created_at') {
        aVal = new Date(a.created_at || 0).getTime();
        bVal = new Date(b.created_at || 0).getTime();
      } else if (sortField === 'total_questions') {
        aVal = a.total_questions || a.questions?.length || 0;
        bVal = b.total_questions || b.questions?.length || 0;
      } else {
        aVal = a[sortField] || 0;
        bVal = b[sortField] || 0;
      }
      if (sortDirection === 'asc') return aVal > bVal ? 1 : -1;
      return aVal < bVal ? 1 : -1;
    });

  const toggleSelectAll = () => {
    if (selectedQuizzes.length === filteredQuizzes.length) {
      setSelectedQuizzes([]);
    } else {
      setSelectedQuizzes(filteredQuizzes.map(q => q.id));
    }
  };

  const toggleSelect = (id) => {
    setSelectedQuizzes(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const getDifficultyColor = (difficulty) => {
    if (!difficulty) return 'text-dark-600 bg-dark-100 dark:bg-dark-800 dark:text-dark-400';
    const d = difficulty.toLowerCase();
    switch (d) {
      case 'easy': return 'text-secondary-600 bg-secondary-100 dark:bg-secondary-900/30 dark:text-secondary-400';
      case 'medium': return 'text-accent-600 bg-accent-100 dark:bg-accent-900/30 dark:text-accent-400';
      case 'hard': return 'text-danger-600 bg-danger-100 dark:bg-danger-900/30 dark:text-danger-400';
      default: return 'text-dark-600 bg-dark-100 dark:bg-dark-800 dark:text-dark-400';
    }
  };

  const getStatusBadge = (isActive) => {
    return isActive
      ? 'bg-secondary-100 text-secondary-700 dark:bg-secondary-900/30 dark:text-secondary-400'
      : 'bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-400';
  };

  return (
    <StudentLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <button 
            onClick={() => navigate('/admin/dashboard')}
            className="inline-flex items-center gap-2 text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to Dashboard</span>
          </button>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">Manage Quizzes</h1>
              <p className="text-dark-500 dark:text-dark-400">Create and manage quizzes and assessments</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => alert('Export quizzes')}>
                <Copy className="w-4 h-4" />
                Duplicate
              </Button>
              <Button variant="primary" onClick={() => setShowCreateModal(true)}>
                <Plus className="w-4 h-4" />
                Create Quiz
              </Button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <Card padding="normal" className="text-center">
            <p className="text-2xl font-bold text-dark-900 dark:text-dark-100">{quizzes.length}</p>
            <p className="text-xs text-dark-500 dark:text-dark-400">Total Quizzes</p>
          </Card>
          <Card padding="normal" className="text-center">
            <p className="text-2xl font-bold text-secondary-600">{quizzes.filter(q => q.is_active).length}</p>
            <p className="text-xs text-dark-500 dark:text-dark-400">Published</p>
          </Card>
          <Card padding="normal" className="text-center">
            <p className="text-2xl font-bold text-accent-600">{quizzes.filter(q => !q.is_active).length}</p>
            <p className="text-xs text-dark-500 dark:text-dark-400">Drafts</p>
          </Card>
          <Card padding="normal" className="text-center">
            <p className="text-2xl font-bold text-primary-600">0</p>
            <p className="text-xs text-dark-500 dark:text-dark-400">Total Attempts</p>
          </Card>
        </div>

        {error && (
          <Card padding="normal" className="mb-6 border border-danger-200 bg-danger-50 text-danger-700 dark:border-danger-800 dark:bg-danger-900/20">
            {error}
          </Card>
        )}

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
          </div>
        ) : (
          <>
            {/* Filters */}
            <Card padding="normal" className="mb-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
                  <input
                    type="text"
                    placeholder="Search quizzes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-900 dark:text-dark-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
                  <Filter className="w-4 h-4" />
                  Filters
                </Button>
              </div>
              
              {showFilters && (
                <div className="mt-4 pt-4 border-t border-dark-200 dark:border-dark-700 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <select className="w-full px-4 py-2 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900">
                    <option>All Subjects</option>
                    {SUBJECTS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                  <select className="w-full px-4 py-2 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900">
                    <option>All Difficulties</option>
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                  <select className="w-full px-4 py-2 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900">
                    <option>All Status</option>
                    <option>Published</option>
                    <option>Draft</option>
                  </select>
                </div>
              )}
            </Card>

            {/* Bulk Actions */}
            {selectedQuizzes.length > 0 && (
              <div className="mb-4 p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg flex items-center justify-between">
                <span className="text-sm text-primary-700 dark:text-primary-400">
                  {selectedQuizzes.length} quiz(zes) selected
                </span>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">Publish</Button>
                  <Button variant="ghost" size="sm">Unpublish</Button>
                  <Button variant="danger" size="sm">Delete</Button>
                </div>
              </div>
            )}

            {/* Quizzes Table */}
            <Card padding="none" className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-dark-50 dark:bg-dark-800/50 border-b border-dark-200 dark:border-dark-700">
                      <th className="px-4 py-3 text-left">
                        <input
                          type="checkbox"
                          checked={selectedQuizzes.length === filteredQuizzes.length && filteredQuizzes.length > 0}
                          onChange={toggleSelectAll}
                          className="rounded border-dark-300"
                        />
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300 cursor-pointer" onClick={() => handleSort('title')}>
                        <div className="flex items-center gap-1">
                          Quiz Title
                          {sortField === 'title' && (sortDirection === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Subject</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Difficulty</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Questions</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Duration</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Status</th>
                      <th className="px-4 py-3 text-right text-sm font-semibold text-dark-700 dark:text-dark-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredQuizzes.map((quiz) => {
                      const subject = SUBJECTS.find(s => s.id === quiz.subject_id);
                      const questionCount = quiz.total_questions || quiz.questions?.length || 0;
                      
                      return (
                        <tr key={quiz.id} className="border-b border-dark-200 dark:border-dark-700 hover:bg-dark-50 dark:hover:bg-dark-800/50 transition-colors">
                          <td className="px-4 py-3">
                            <input
                              type="checkbox"
                              checked={selectedQuizzes.includes(quiz.id)}
                              onChange={() => toggleSelect(quiz.id)}
                              className="rounded border-dark-300"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <div>
                              <p className="text-sm font-medium text-dark-900 dark:text-dark-100">{quiz.title}</p>
                              <p className="text-xs text-dark-500 dark:text-dark-400">Created {formatDate(quiz.created_at)}</p>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded text-xs font-medium bg-${subject?.color || 'primary'}-100 text-${subject?.color || 'primary'}-700 dark:bg-${subject?.color || 'primary'}-900/30 dark:text-${subject?.color || 'primary'}-400`}>
                              {subject?.name || 'General'}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(quiz.difficulty)}`}>
                              {quiz.difficulty || 'Medium'}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm text-dark-700 dark:text-dark-300">{questionCount}</td>
                          <td className="px-4 py-3 text-sm text-dark-700 dark:text-dark-300">{quiz.duration || '0'} min</td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(quiz.is_active)}`}>
                              {getQuizStatus(quiz)}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="flex items-center justify-end gap-1">
                              <Button variant="ghost" size="sm" onClick={() => alert(`Preview ${quiz.title}`)}>
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => alert(`Edit ${quiz.title}`)}>
                                <Edit2 className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => alert(`Delete ${quiz.title}`)}>
                                <Trash2 className="w-4 h-4 text-danger-600" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              
              {filteredQuizzes.length === 0 && (
                <div className="text-center py-12">
                  <Search className="w-12 h-12 text-dark-400 mx-auto mb-3" />
                  <p className="text-dark-500 dark:text-dark-400">No quizzes found matching your search.</p>
                </div>
              )}
            </Card>
          </>
        )}

        {/* Create Quiz Modal (Simple) */}
        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <Card padding="large" className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-dark-900 dark:text-dark-100">Create New Quiz</h2>
                <button onClick={() => setShowCreateModal(false)} className="p-1 hover:bg-dark-100 rounded">
                  <Trash2 className="w-5 h-5 text-dark-500" />
                </button>
              </div>
              
              <div className="space-y-4">
                <Input label="Quiz Title" placeholder="Enter quiz title" />
                <div>
                  <label className="label">Subject</label>
                  <select className="w-full px-4 py-2.5 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900">
                    <option>Select subject</option>
                    {SUBJECTS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Difficulty</label>
                    <select className="w-full px-4 py-2.5 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900">
                      <option>Easy</option>
                      <option>Medium</option>
                      <option>Hard</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Duration (minutes)</label>
                    <input type="number" className="input" placeholder="15" />
                  </div>
                </div>
                <div>
                  <label className="label">Description</label>
                  <textarea className="w-full px-4 py-2.5 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900" rows={3} placeholder="Quiz description..."></textarea>
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <Button variant="outline" fullWidth onClick={() => setShowCreateModal(false)}>Cancel</Button>
                <Button variant="primary" fullWidth onClick={() => { setShowCreateModal(false); alert('Quiz created!'); }}>Create Quiz</Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </StudentLayout>
  );
};

export default Quizzes;