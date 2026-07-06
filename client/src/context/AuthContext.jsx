import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { mockCurrentUser } from '../utils/mockData';

export const AuthContext = createContext(undefined);

const AUTH_STORAGE_KEY = 'ig_clone_auth_user';

/**
 * Provides authentication state to the app. This is intentionally mocked —
 * swap the bodies of login/register for real calls to services/api.js
 * (authApi.login / authApi.register) once the backend exists.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore a "session" from localStorage on first load.
  useEffect(() => {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (_credentials) => {
    // TODO: replace with `await authApi.login(_credentials)`
    setUser(mockCurrentUser);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(mockCurrentUser));
    return mockCurrentUser;
  }, []);

  const register = useCallback(async (payload) => {
    // TODO: replace with `await authApi.register(payload)`
    const newUser = { ...mockCurrentUser, ...payload };
    setUser(newUser);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
    return newUser;
  }, []);

  const logout = useCallback(() => {
    // TODO: replace with `await authApi.logout()`
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }, []);

  const updateUser = useCallback((updates) => {
    setUser((prev) => {
      const next = { ...prev, ...updates };
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      register,
      logout,
      updateUser,
    }),
    [user, isLoading, login, register, logout, updateUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
