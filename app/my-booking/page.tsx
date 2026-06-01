'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { useAuthStore } from '@/store/authStore';
import { Booking } from '@/types';
import {
  Calendar, MapPin, Users, CheckCircle, Clock, XCircle,
  Upload, Eye, ArrowRight, Ticket
} from 'lucide-react';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

const StatusBadge = ({ status }: { status: string }) => {
  const map: Record<string, { label: string; cls: string; icon: JSX.Element }> = {
    VERIFIED: {
      label: 'Terverifikasi',
      cls: 'bg-green-50 text-green-700 border-green-100',
      icon: <CheckCircle size={13} className="text-green-500" />,
    },
    PENDING: {
      label: 'Menunggu Verifikasi',
      cls: 'bg-yellow-50 text-yellow-700 border-yellow-100',
      icon: <Clock size={13} className="text-yellow-500" />,
    },
    REJECTED: {
      label: 'Ditolak',
      cls: 'bg-red-50 text-red-700 border-red-100',
      icon: <XCircle size={13} className="text-red-500" />,
    },
  };
  const s = map[status] || {
    label: status,
    cls: 'bg-gray-50 text-gray-600 border-gray-100',
    icon: <Clock size={13} className="text-gray-400" />,
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${s.cls}`}>
      {s.icon} {s.label}
    </span>
  );
};

const SkeletonCard = () => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 animate-pulse space-y-4">
    <div className="h-5 bg-gray-100 rounded w-1/3" />
    <div className="h-4 bg-gray-100 rounded w-2/3" />
    <div className="h-4 bg-gray-100 rounded w-1/2" />
  </div>
);

export default function MyBookingPage() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuthStore();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
      return;
    }
    if (isAuthenticated && user) fetchBookings();
  }, [isAuthenticated, authLoading, user]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError(null);

      // ✅ Fetch dari API Route proxy (server-side, pakai ADMIN_TOKEN)
      // Filter by email agar user hanya lihat booking miliknya
      // ADMIN tidak perlu filter → kirim tanpa email param
      const url = user?.role === 'ADMIN'
        ? '/api/my-bookings'
        : `/api/my-bookings?email=${encodeURIComponent(user?.email || '')}`;

      const res = await fetch(url);

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Gagal memuat booking');
      }

      const data = await res.json();

      // Urutkan: terbaru di atas
      data.sort((a: any, b: any) => b.id - a.id);

      setBookings(data);
    } catch (err: any) {
      console.error('Gagal memuat booking:', err);
      setError(err.message || 'Gagal memuat data booking');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`${jakarta.className} min-h-screen bg-gray-50`}>
      {/* Header */}
      <section className="bg-[#FF5A7A] text-white py-14 -mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="flex items-center gap-3 mb-2">
            <Ticket size={28} />
            <h1 className="text-2xl md:text-3xl font-extrabold">Riwayat Booking Saya</h1>
          </div>
          <p className="text-white/80 text-sm">Pantau dan kelola semua pesanan wisatamu</p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {loading || authLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => <SkeletonCard key={i} />)}
          </div>
        ) : error ? (
          // Tampilkan error jika gagal fetch
          <div className="text-center py-20">
            <div className="text-5xl mb-4">⚠️</div>
            <p className="text-gray-500 text-lg font-semibold mb-2">Gagal memuat data</p>
            <p className="text-gray-400 text-sm mb-6">{error}</p>
            <button
              onClick={fetchBookings}
              className="bg-[#FF5A7A] hover:bg-[#ff3d64] text-white rounded-full px-8 py-3 font-bold text-sm transition-all active:scale-95"
            >
              Coba Lagi
            </button>
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🎫</div>
            <p className="text-gray-500 text-lg font-semibold mb-2">Belum ada booking</p>
            <p className="text-gray-400 text-sm mb-6">Yuk, pesan tiket wisata favoritmu sekarang!</p>
            <Link href="/wisata">
              <button className="bg-[#FF5A7A] hover:bg-[#ff3d64] text-white rounded-full px-8 py-3 font-bold text-sm transition-all active:scale-95 shadow-lg shadow-pink-100 inline-flex items-center gap-2">
                Jelajahi Wisata <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking: any, i) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
              >
                {/* Status bar top */}
                <div className={`h-1 ${
                  booking.paymentStatus === 'VERIFIED' ? 'bg-green-400' :
                  booking.paymentStatus === 'REJECTED' ? 'bg-red-400' : 'bg-yellow-400'
                }`} />

                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    {/* Info kiri */}
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-xs text-gray-400 font-medium mb-0.5">Booking #{booking.id}</p>
                          <h3 className="text-lg font-bold text-gray-900">
                            {booking.wisata?.name || `Wisata #${booking.wisataId}`}
                          </h3>
                        </div>
                        <StatusBadge status={booking.paymentStatus} />
                      </div>

                      <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1.5">
                          <Calendar size={14} className="text-[#FF5A7A]" />
                          <span>
                            {new Date(booking.visitDate).toLocaleDateString('id-ID', {
                              day: 'numeric', month: 'long', year: 'numeric'
                            })}
                          </span>
                        </div>
                        {booking.wisata?.location && (
                          <div className="flex items-center gap-1.5">
                            <MapPin size={14} className="text-[#FF5A7A]" />
                            <span>{booking.wisata.location}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1.5">
                          <Users size={14} className="text-[#FF5A7A]" />
                          <span>{booking.totalTicket} tiket</span>
                        </div>
                      </div>
                    </div>

                    {/* Info kanan + aksi */}
                    <div className="flex flex-col items-end gap-3">
                      <div className="text-right">
                        <p className="text-xs text-gray-400">Total Harga</p>
                        <p className="text-xl font-extrabold text-[#FF5A7A]">
                          Rp {booking.totalPrice?.toLocaleString('id-ID') ?? '-'}
                        </p>
                      </div>

                      <div className="flex gap-2">
                        {booking.paymentStatus === 'PENDING' && (
                          <Link href={`/payment/${booking.id}`}>
                            <button
                              id={`upload-proof-${booking.id}`}
                              className="inline-flex items-center gap-1.5 bg-[#FF5A7A] hover:bg-[#ff3d64] text-white rounded-xl px-4 py-2 text-xs font-bold transition-all active:scale-95"
                            >
                              <Upload size={13} /> Upload Bukti
                            </button>
                          </Link>
                        )}
                        <Link href={`/booking/${booking.id}`}>
                          <button
                            id={`view-booking-${booking.id}`}
                            className="inline-flex items-center gap-1.5 border border-gray-200 text-gray-600 hover:border-[#FF5A7A] hover:text-[#FF5A7A] rounded-xl px-4 py-2 text-xs font-bold transition-all"
                          >
                            <Eye size={13} /> Detail
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}