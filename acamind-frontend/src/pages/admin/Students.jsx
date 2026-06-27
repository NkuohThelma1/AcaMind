import { Button } from '@/components/common/Button';
import Card from '@/components/common/Card';
import StudentLayout from '@/components/layout/StudentLayout';
import api from '@/services/api';
import { ArrowLeft, ChevronDown, ChevronUp, Download, Edit2, Eye, Filter, Search, Trash2, UserPlus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Students = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [gradeFilter, setGradeFilter] = useState('all');
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const loadStudents = async () => {
      setLoading(true);
      try {
        const params = {
          search: searchQuery || undefined,
          status: statusFilter !== 'all' ? statusFilter : undefined,
        };
        const response = await api.get('/admin/students', { params });
        setStudents(response.data.data || []);
      } catch (err) {
        console.error('Load students error:', err);
      } finally {
        setLoading(false);
      }
    };

    const timeout = setTimeout(loadStudents, 300);
    return () => clearTimeout(timeout);
  }, [searchQuery, statusFilter]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const formatTimestamp = (value) => {
    if (!value) return 'N/A';
    return new Date(value).toLocaleString();
  };

  const getSortValue = (item, field) => {
    if (field === 'avgScore') return item.quizAttempts?.[0]?.avg_score ?? 0;
    if (field === 'grade') return item.grade || '';
    return item[field] ?? '';
  };

  const filteredStudents = students
    .filter((s) => {
      const matchesText = [s.name, s.email, s.student_id].some((value) =>
        value?.toString().toLowerCase().includes(searchQuery.toLowerCase())
      );
      const matchesGrade = gradeFilter === 'all' || s.grade === gradeFilter;
      return matchesText && matchesGrade;
    })
    .sort((a, b) => {
      const aVal = getSortValue(a, sortField);
      const bVal = getSortValue(b, sortField);
      if (sortDirection === 'asc') return aVal > bVal ? 1 : -1;
      return aVal < bVal ? 1 : -1;
    });

  const toggleSelectAll = () => {
    if (selectedStudents.length === filteredStudents.length) {
      setSelectedStudents([]);
    } else {
      setSelectedStudents(filteredStudents.map(s => s.id));
    }
  };

  const toggleSelect = (id) => {
    setSelectedStudents(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-secondary-600';
    if (score >= 60) return 'text-primary-600';
    if (score >= 50) return 'text-accent-600';
    return 'text-danger-600';
  };

  const getStatusBadge = (status) => {
    const isActive = status === 'active' || status === true;
    return isActive
      ? 'bg-secondary-100 text-secondary-700 dark:bg-secondary-900/30 dark:text-secondary-400'
      : 'bg-danger-100 text-danger-700 dark:bg-danger-900/30 dark:text-danger-400';
  };

  if (loading) {
    return (
      <StudentLayout>
        <div className="p-4 sm:p-6 lg:p-8 flex items-center justify-center h-screen">
          <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
        </div>
      </StudentLayout>
    );
  }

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
              <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">Manage Students</h1>
              <p className="text-dark-500 dark:text-dark-400">View and manage student accounts</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => alert('Export to CSV')}>
                <Download className="w-4 h-4" />
                Export
              </Button>
              <Button variant="primary" onClick={() => alert('Add student form')}>
                <UserPlus className="w-4 h-4" />
                Add Student
              </Button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <Card padding="normal" className="mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
              <input
                type="text"
                placeholder="Search students..."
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
              <select
                value={gradeFilter}
                onChange={(e) => setGradeFilter(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900"
              >
                <option value="all">All Grades</option>
                <option value="Form 3">Form 3</option>
                <option value="Form 4">Form 4</option>
                <option value="Form 5">Form 5</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
              <select className="w-full px-4 py-2 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900">
                <option>All Subjects</option>
                <option>Biology</option>
                <option>Chemistry</option>
                <option>Mathematics</option>
              </select>
            </div>
          )}
        </Card>

        {/* Bulk Actions */}
        {selectedStudents.length > 0 && (
          <div className="mb-4 p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg flex items-center justify-between">
            <span className="text-sm text-primary-700 dark:text-primary-400">
              {selectedStudents.length} student(s) selected
            </span>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm">Activate</Button>
              <Button variant="ghost" size="sm">Deactivate</Button>
              <Button variant="danger" size="sm">Delete</Button>
            </div>
          </div>
        )}

        {/* Students Table */}
        <Card padding="none" className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-dark-50 dark:bg-dark-800/50 border-b border-dark-200 dark:border-dark-700">
                  <th className="px-4 py-3 text-left">
                    <input
                      type="checkbox"
                      checked={selectedStudents.length === filteredStudents.length && filteredStudents.length > 0}
                      onChange={toggleSelectAll}
                      className="rounded border-dark-300"
                    />
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300 cursor-pointer" onClick={() => handleSort('name')}>
                    <div className="flex items-center gap-1">
                      Student
                      {sortField === 'name' && (sortDirection === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">ID</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300 cursor-pointer" onClick={() => handleSort('grade')}>
                    <div className="flex items-center gap-1">
                      Grade
                      {sortField === 'grade' && (sortDirection === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Attempts</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300 cursor-pointer" onClick={() => handleSort('avgScore')}>
                    <div className="flex items-center gap-1">
                      Avg Score
                      {sortField === 'avgScore' && (sortDirection === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark-700 dark:text-dark-300">Last Active</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-dark-700 dark:text-dark-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="border-b border-dark-200 dark:border-dark-700 hover:bg-dark-50 dark:hover:bg-dark-800/50 transition-colors">
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedStudents.includes(student.id)}
                        onChange={() => toggleSelect(student.id)}
                        className="rounded border-dark-300"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                          <span className="text-sm font-bold text-primary-600">{student.name.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-dark-900 dark:text-dark-100">{student.name}</p>
                          <p className="text-xs text-dark-500 dark:text-dark-400">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-dark-700 dark:text-dark-300">{student.student_id}</td>
                    <td className="px-4 py-3 text-sm text-dark-700 dark:text-dark-300">{student.grade || '—'}</td>
                    <td className="px-4 py-3 text-sm text-dark-700 dark:text-dark-300">{student.quiz_attempts_count ?? 0}</td>
                    <td className="px-4 py-3">
                      <span className={`text-sm font-bold ${getScoreColor(student.avg_score ?? student.quizAttempts?.[0]?.avg_score ?? 0)}`}>
                        {student.avg_score ?? student.quizAttempts?.[0]?.avg_score ?? 0}%
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(student.is_active)}`}>
                        {student.is_active ? 'active' : 'inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-dark-500 dark:text-dark-400">{formatTimestamp(student.updated_at ?? student.created_at)}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="sm" onClick={() => alert(`View ${student.name}`)}>
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => alert(`Edit ${student.name}`)}>
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => alert(`Delete ${student.name}`)}>
                          <Trash2 className="w-4 h-4 text-danger-600" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredStudents.length === 0 && (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-dark-400 mx-auto mb-3" />
              <p className="text-dark-500 dark:text-dark-400">No students found matching your search.</p>
            </div>
          )}
        </Card>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-6">
          <p className="text-sm text-dark-500 dark:text-dark-400">
            Showing {filteredStudents.length} of {students.length} students
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>Previous</Button>
            <Button variant="outline" size="sm" disabled>Next</Button>
          </div>
        </div>
      </div>
    </StudentLayout>
  );
};

export default Students;