import { authService } from '@/services/authService';
import { ROLES, STORAGE_KEYS } from '@/utils/constants';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);


export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEYS.USER);
        if (stored) {
          const parsed = JSON.parse(stored);
          setUser(parsed);
          try {
            const current = await authService.getCurrentUser();
            if (current) {
              setUser(current);
              localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(current));
            }
          } catch {
            console.log('Session expired');
          }

        }
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    init();
  }, []);

  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    try {
      const { user: u } = await authService.login(email, password);
      setUser(u);
      return { success: true, user: u };
    } catch (error) {
      console.error('Login error:', error);
      const errorMsg = error.response?.data?.message 
        || error.message 
        || 'Login failed';
      return { success: false, error: errorMsg };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (data) => {
    setIsLoading(true);
    try {
      const { user: u } = await authService.register(data);
      setUser(u);
      return { success: true, user: u };
    } catch (error) {
      console.error('Register error:', error);
      const errorMsg = error.response?.data?.message 
        || error.message 
        || 'Registration failed';
      return { 
        success: false, 
        error: errorMsg,
        errors: error.response?.data?.errors 
      };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateUser = useCallback((partial) => {
    setUser((prev) => {
      const next = { ...(prev || {}), ...partial };
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(next));
      return next;
    });
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isAdmin: user?.role === ROLES.ADMIN,
      isStudent: user?.role === ROLES.STUDENT,
      isLoading,
      login,
      register,
      updateUser,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be in AuthProvider');
  return ctx;
};



