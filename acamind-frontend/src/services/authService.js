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

  async forgotPassword(email) {
    const response = await api.post('/forgot-password', { email });
    return response.data;
  },

  async resetPassword({ token, email, password, passwordConfirmation }) {
    const response = await api.post('/reset-password', {
      token,
      email,
      password,
      password_confirmation: passwordConfirmation,
    });
    return response.data;
  },

  async updateProfile(data) {
    const response = await api.put('/profile', data);
    const { user } = response.data;
    if (user) localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    return user;
  },

  async changePassword({ currentPassword, password, passwordConfirmation }) {
    const response = await api.put('/password', {
      current_password: currentPassword,
      password,
      password_confirmation: passwordConfirmation,
    });
    return response.data;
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