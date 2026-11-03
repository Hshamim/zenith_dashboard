"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

// Updated types to match the new AuthUser from lib/auth
interface User {
  id: string;
  name: string | null;
  email: string;
  role: 'ADMIN' | 'MANAGER' | 'USER';
  subscription: 'free' | 'pro' | 'enterprise';
  avatar?: string | null;
  workspaces?: { id: string; name: string; role: string }[];
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: any) => Promise<boolean>;
  logout: () => Promise<void>;
  checkSession: () => Promise<void>;
  // Restoring legacy properties for compatibility
  updateUser: (data: Partial<User>) => Promise<void>;
  currentWorkspace: { id: string; name: string; role: string } | null;
  setCurrentWorkspace: (workspace: { id: string; name: string; role: string }) => Promise<void>;
  isSwitching: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEFAULT_WORKSPACE = { id: 'ws1', name: 'Acme Corp', role: 'ADMIN' };

/**
 * `initialUser` is resolved on the server in the root layout. When it is
 * provided (including `null` for "not signed in"), the first render already
 * knows the auth state, so we skip the client round trip to /api/auth/session
 * and the full-screen "Loading workspace..." spinner it used to cause.
 */
export function AuthProvider({ children, initialUser }: { children: React.ReactNode; initialUser?: User | null }) {
  const hasServerSession = initialUser !== undefined;
  const [user, setUser] = useState<User | null>(initialUser ?? null);
  const [currentWorkspace, setCurrentWorkspace] = useState<{ id: string; name: string; role: string } | null>(
    initialUser ? DEFAULT_WORKSPACE : null
  );
  const [isLoading, setIsLoading] = useState(!hasServerSession);
  const [isSwitching, setIsSwitching] = useState(false);
  const router = useRouter();

  const checkSession = async () => {
    try {
      const res = await fetch('/api/auth/session');
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        
        // Mock workspace and subscription for legacy compatibility
        if (data.user && !currentWorkspace) {
          setCurrentWorkspace(DEFAULT_WORKSPACE);
        }
      } else {
        setUser(null);
      }
    } catch (err) {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!hasServerSession) checkSession();
  }, []);

  useEffect(() => {
    // Expose auth state for debugging in browser console
    if (typeof window !== 'undefined') {
      (window as any).zenithAuth = { user, isLoading, isAuthenticated: !!user };
    }
  }, [user, isLoading]);

  const login = async (credentials: any) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        if (data.user && !currentWorkspace) setCurrentWorkspace(DEFAULT_WORKSPACE);
        return true;
      }
      return false;
    } catch (err) {
      return false;
    }
  };

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    router.push('/auth/login');
  };

  // Mocks for legacy compatibility
  const updateUser = async (data: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...data } : null);
  };

  const handleSetCurrentWorkspace = async (workspace: { id: string; name: string; role: string }) => {
    setIsSwitching(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setCurrentWorkspace(workspace);
    setIsSwitching(false);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      isLoading, 
      login, 
      logout,
      checkSession,
      updateUser,
      currentWorkspace,
      setCurrentWorkspace: handleSetCurrentWorkspace,
      isSwitching
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
