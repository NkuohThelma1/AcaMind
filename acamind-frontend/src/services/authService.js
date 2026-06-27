import api from './api';
import { STORAGE_KEYS, ROLES } from '@/utils/constants';

export const authService = {
  async login(email, password) {
    const response = await api.post('/login', { email, password });
    const { user, token } = response.data;
    if (user) localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    if (token) localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    return { user, token };
  },

  async register(data) {
    const response = await api.post('/register', {
      name: data.fullName,
      email: data.email,
      student_id: data.studentId,
      password: data.password,
      password_confirmation: data.passwordConfirmation,
      role: ROLES.STUDENT,
      level: data.level,
    });
    const { user, token } = response.data;
    if (user) localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    if (token) localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    return { user, token };
  },

  async logout() {
    try {
      await api.post('/logout');
    } catch (e) {
      console.error(e);
    } finally {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
      window.location.href = '/login';
    }
  },

  async getCurrentUser() {
    const response = await api.get('/user');
    return response.data;
  },
};

export default authService;