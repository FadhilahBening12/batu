'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { Mail, Lock, Eye, EyeOff, User, UserPlus } from 'lucide-react';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await register(name, email, password);
    } catch {
      // error sudah ditangani di AuthContext (toast)
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`${jakarta.className} min-h-[calc(100vh-80px)] flex items-center justify-center px-4 bg-gray-50`}>
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-[#FF5A7A] to-[#ff8fa3]" />

          <div className="p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-50 rounded-2xl mb-4">
                <UserPlus size={28} className="text-[#FF5A7A]" />
              </div>
              <h1 className="text-2xl font-extrabold text-gray-900">Buat Akun Baru</h1>
              <p className="text-gray-400 text-sm mt-1">Daftar dan mulai petualangan wisatamu</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Nama */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nama Lengkap</label>
                <div className="relative">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    id="register-name"
                    type="text"
                    placeholder="Nama kamu"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF5A7A] focus:ring-2 focus:ring-[#FF5A7A]/20 outline-none text-sm text-gray-800 placeholder:text-gray-400 transition"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    id="register-email"
                    type="email"
                    placeholder="contoh@email.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF5A7A] focus:ring-2 focus:ring-[#FF5A7A]/20 outline-none text-sm text-gray-800 placeholder:text-gray-400 transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    id="register-password"
                    type={showPass ? 'text' : 'password'}
                    placeholder="Minimal 6 karakter"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    minLength={6}
                    className="w-full pl-10 pr-10 py-3 rounded-xl border border-gray-200 focus:border-[#FF5A7A] focus:ring-2 focus:ring-[#FF5A7A]/20 outline-none text-sm text-gray-800 placeholder:text-gray-400 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(v => !v)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                id="register-submit"
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#FF5A7A] hover:bg-[#ff3d64] disabled:opacity-60 text-white rounded-xl py-3 font-bold text-sm transition-all active:scale-95 shadow-lg shadow-pink-100 mt-2"
              >
                {isSubmitting ? 'Mendaftar...' : 'Daftar Sekarang'}
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
              Sudah punya akun?{' '}
              <Link href="/login" className="text-[#FF5A7A] font-semibold hover:underline">
                Masuk
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}