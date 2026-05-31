import api from '@/lib/axios';
import { AuthResponse, User } from '@/types';

interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: 'USER' | 'ADMIN';
}

// Decode JWT payload (base64url → JSON) tanpa library tambahan
function decodeJwt(token: string): User | null {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const payload = JSON.parse(json);
    return {
      id: payload.sub,
      name: payload.name || payload.email?.split('@')[0] || 'User',
      email: payload.email,
      role: payload.role as 'USER' | 'ADMIN',
      createdAt: new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export const authService = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    const response = await api.post('/auth/login', payload);
    const data = response.data;

    // Backend returns { message: "Login berhasil", access_token: "..." }
    const token: string = data.access_token || data.token;
    if (!token) throw new Error('Token tidak ditemukan dalam response');

    // Decode JWT to extract user info (sub, email, role)
    const user = decodeJwt(token);
    if (!user) throw new Error('Gagal membaca informasi pengguna dari token');

    return { token, user };
  },

  async register(payload: RegisterPayload): Promise<any> {
    const response = await api.post('/users', payload);
    return response.data;
  },

  async getCurrentUser(): Promise<User> {
    const response = await api.get('/users/me');
    return response.data;
  },
};
