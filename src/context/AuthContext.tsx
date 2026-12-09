import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export interface MemberProfile {
  id: number;
  email: string;
  full_name: string;
  role: 'admin' | 'teacher' | 'parent';
  phone: string;
  child_name: string;
  child_grade: string;
  status: string;
  created_at: string;
}

interface AuthContextValue {
  user: MemberProfile | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (payload: {
    email: string;
    password: string;
    fullName: string;
    phone?: string;
    childName?: string;
    childGrade?: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (payload: {
    full_name: string;
    phone: string;
    child_name: string;
    child_grade: string;
  }) => Promise<{ ok: boolean; error?: string }>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const TOKEN_KEY = 'kf-bangkok-token';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  });
  const [user, setUser] = useState<MemberProfile | null>(null);
  const [loading, setLoading] = useState(Boolean(token));

  const fetchMe = useCallback(async (authToken: string) => {
    try {
      const res = await fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (!res.ok) {
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
        setUser(null);
        return;
      }
      const data = await res.json();
      setUser(data.member || null);
    } catch {
      // backend offline
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      fetchMe(token);
    } else {
      setLoading(false);
    }
  }, [token, fetchMe]);

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) return { ok: false, error: data.error || 'Login failed' };
      localStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setUser(data.member);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Cannot reach backend server (port 4000)' };
    }
  };

  const register = async (payload: {
    email: string;
    password: string;
    fullName: string;
    phone?: string;
    childName?: string;
    childGrade?: string;
  }) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) return { ok: false, error: data.error || 'Registration failed' };
      localStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setUser(data.member);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Cannot reach backend server (port 4000)' };
    }
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  };

  const updateProfile = async (payload: {
    full_name: string;
    phone: string;
    child_name: string;
    child_grade: string;
  }) => {
    if (!token) return { ok: false, error: 'Not authenticated' };
    try {
      const res = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) return { ok: false, error: data.error || 'Update failed' };
      setUser(data.member);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Network error' };
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
