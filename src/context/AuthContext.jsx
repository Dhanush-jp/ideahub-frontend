/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from 'react';
import { login as loginApi, register as registerApi } from '../services/authService';
import { TOKEN_KEY, USER_KEY } from '../utils/constants';

const AuthContext = createContext(null);

function readInitialUser() {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readInitialUser);

  const isAuthenticated = Boolean(localStorage.getItem(TOKEN_KEY));

  function setSessionFromAuthResponse(response) {
    if (!response?.token) return;

    localStorage.setItem(TOKEN_KEY, response.token);
    const sessionUser = {
      id: response.userId,
      username: response.username,
      email: response.email,
      role: response.role,
    };
    localStorage.setItem(USER_KEY, JSON.stringify(sessionUser));
    setUser(sessionUser);
  }

  async function login(payload) {
    const response = await loginApi(payload);
    setSessionFromAuthResponse(response);
  }

  async function register(payload) {
    const response = await registerApi(payload);
    setSessionFromAuthResponse(response);
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  }

  const value = useMemo(
    () => ({ user, isAuthenticated, login, register, logout, setSessionFromAuthResponse }),
    [user, isAuthenticated]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
}
