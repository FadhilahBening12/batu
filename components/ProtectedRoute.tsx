'use client';

import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import LoadingSpinner from './LoadingSpinner';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { user, isLoading } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        router.push('/login');
      } else if (allowedRoles) {
        // Case-insensitive role check (backend returns 'ADMIN', pages may use 'admin')
        const userRole = user.role?.toUpperCase();
        const allowed = allowedRoles.map(r => r.toUpperCase());
        if (!allowed.includes(userRole)) {
          router.push('/');
        }
      }
    }
  }, [user, isLoading, router, allowedRoles]);

  if (isLoading) return <LoadingSpinner />;
  if (!user) return null;
  if (allowedRoles) {
    const userRole = user.role?.toUpperCase();
    const allowed = allowedRoles.map(r => r.toUpperCase());
    if (!allowed.includes(userRole)) return null;
  }
  return <>{children}</>;
}