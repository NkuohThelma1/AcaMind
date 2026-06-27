export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
export const STORAGE_KEYS = {
  TOKEN: 'acamind_token',
  USER: 'acamind_user',
  THEME: 'acamind_theme',
};
export const ROLES = {
  STUDENT: 'student',
  ADMIN: 'admin',
};
// Supported Subjects
export const SUBJECTS = [
  { id: 'biology', name: 'Biology', icon: 'Dna', color: 'secondary' },
  { id: 'chemistry', name: 'Chemistry', icon: 'FlaskConical', color: 'danger' },
  { id: 'pure-mathematics', name: 'Pure Mathematics', icon: 'Calculator', color: 'primary' },
  { id: 'further-mathematics', name: 'Further Mathematics', icon: 'Sigma', color: 'primary' },
  { id: 'physics', name: 'Physics', icon: 'Atom', color: 'accent' },
  { id: 'computer-science', name: 'Computer Science', icon: 'Monitor', color: 'primary' },
  { id: 'ict', name: 'ICT', icon: 'Wifi', color: 'secondary' },
  { id: 'food-science', name: 'Food Science', icon: 'Apple', color: 'accent' },
  { id: 'geology', name: 'Geology', icon: 'Mountain', color: 'danger' },
  { id: 'english', name: 'English Language', icon: 'BookOpen', color: 'primary' },
];