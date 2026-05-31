'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { authService } from '@/services/authService';
import { toast } from 'sonner';

interface AuthContextType {
  user: { id: number; name: string; email: string; role: string } | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { user, token, isAuthenticated, isLoading, setAuth, logout: storeLogout } = useAuthStore();

  const login = async (email: string, password: string) => {
    try {
      const result = await authService.login({ email, password });
      
      // Simpan ke zustand store (otomatis simpan ke localStorage)
      setAuth(result);
      
      // Simpan token ke cookie agar middleware bisa baca
      if (typeof document !== 'undefined') {
        document.cookie = `token=${result.token}; path=/; max-age=${60 * 60 * 24 * 7}`;
      }
      
      toast.success(`Selamat datang, ${result.user.name}! 🎉`);
      
      // Redirect berdasarkan role (case-insensitive)
      const role = result.user.role?.toUpperCase();
      if (role === 'ADMIN') {
        router.push('/admin/dashboard');
      } else {
        router.push('/wisata');
      }
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || 'Login gagal. Periksa email dan password.';
      toast.error(msg);
      throw err;
    }
  };

  const register = async (name: string, email: string, password: string) => {
    try {
      await authService.register({ name, email, password, role: 'USER' });
      toast.success('Registrasi berhasil! Silakan login.');
      router.push('/login');
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || 'Registrasi gagal.';
      toast.error(msg);
      throw err;
    }
  };

  const logout = () => {
    storeLogout();
    // Hapus cookie
    if (typeof document !== 'undefined') {
      document.cookie = 'token=; path=/; max-age=0';
    }
    toast.success('Sampai jumpa! 👋');
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  // Return safe defaults during SSR or when outside provider
  if (!context) {
    return {
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: true,
      login: async () => { throw new Error('Not in AuthProvider'); },
      register: async () => { throw new Error('Not in AuthProvider'); },
      logout: () => {},
    } as AuthContextType;
  }
  return context;
}