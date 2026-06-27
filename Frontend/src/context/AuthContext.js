// App-wide auth state. Screens read this instead of calling authApi directly.
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  getCurrentUser,
  login as apiLogin,
  logout as apiLogout,
  register as apiRegister,
} from '../api/authApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // 'loading' while restoring a session, then 'authed' | 'guest'
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    (async () => {
      try {
        const current = await getCurrentUser();
        setUser(current);
        setStatus(current ? 'authed' : 'guest');
      } catch {
        setStatus('guest');
      }
    })();
  }, []);

  const signIn = useCallback(async (credentials) => {
    const u = await apiLogin(credentials); // throws on bad credentials
    setUser(u);
    setStatus('authed');
    return u;
  }, []);

  const signUp = useCallback(async (data) => {
    const u = await apiRegister(data); // throws if email taken
    setUser(u);
    setStatus('authed');
    return u;
  }, []);

  const signOut = useCallback(async () => {
    await apiLogout();
    setUser(null);
    setStatus('guest');
  }, []);

  return (
    <AuthContext.Provider value={{ user, status, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
