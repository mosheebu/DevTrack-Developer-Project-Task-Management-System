import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (localStorage.getItem('devtrack_token')) api.get('/auth/me').then(r => setUser(r.data.user)).catch(() => {
      localStorage.removeItem('devtrack_token');
    }).finally(() => setLoading(false));
    else setLoading(false);
  }, []);
  const login = async (path, data) => {
    const res = await api.post(`/auth/${path}`, data);
    localStorage.setItem('devtrack_token', res.data.token);
    setUser(res.data.user);
  };
  const logout = () => { localStorage.removeItem('devtrack_token'); setUser(null); };
  return <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
