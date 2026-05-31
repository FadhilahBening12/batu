'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { wisataService } from '@/services/wisataService';
import { bookingService } from '@/services/bookingService';
import { Booking } from '@/types';
import ProtectedRoute from '@/components/ProtectedRoute';
import Link from 'next/link';
import {
  BarChart3, Ticket, MapPin, TrendingUp,
  CheckCircle, Clock, XCircle, ChevronRight
} from 'lucide-react';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

const StatusBadge = ({ status }: { status: string }) => {
  if (status === 'VERIFIED') return <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-green-50 text-green-700">Terverifikasi</span>;
  if (status === 'REJECTED') return <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-red-50 text-red-700">Ditolak</span>;
  return <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-yellow-50 text-yellow-700">Menunggu</span>;
};

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [wisataCount, setWisataCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [wisataData, bookingData] = await Promise.all([
        wisataService.getAllWisata(),
        bookingService.getBookings(),
      ]);
      setWisataCount(wisataData.length);
      setBookings(bookingData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const totalRevenue = bookings
    .filter(b => b.paymentStatus === 'VERIFIED')
    .reduce((acc, b) => acc + (b.totalPrice || 0), 0);

  const pendingCount = bookings.filter(b => b.paymentStatus === 'PENDING').length;
  const verifiedCount = bookings.filter(b => b.paymentStatus === 'VERIFIED').length;

  const stats = [
    {
      title: 'Total Wisata',
      value: loading ? '...' : wisataCount.toString(),
      icon: MapPin,
      color: 'bg-blue-500',
      textColor: 'text-blue-500',
      bgLight: 'bg-blue-50',
    },
    {
      title: 'Total Booking',
      value: loading ? '...' : bookings.length.toString(),
      icon: Ticket,
      color: 'bg-[#FF5A7A]',
      textColor: 'text-[#FF5A7A]',
      bgLight: 'bg-pink-50',
    },
    {
      title: 'Menunggu Verifikasi',
      value: loading ? '...' : pendingCount.toString(),
      icon: Clock,
      color: 'bg-yellow-500',
      textColor: 'text-yellow-500',
      bgLight: 'bg-yellow-50',
    },
    {
      title: 'Total Revenue',
      value: loading ? '...' : `Rp ${(totalRevenue / 1000000).toFixed(1)}Jt`,
      icon: TrendingUp,
      color: 'bg-green-500',
      textColor: 'text-green-500',
      bgLight: 'bg-green-50',
    },
  ];

  const recentBookings = bookings.slice(0, 5);

  return (
    <ProtectedRoute allowedRoles={['ADMIN']}>
      <div className={`${jakarta.className} min-h-screen bg-gray-50`}>
        {/* Header */}
        <section className="bg-[#FF5A7A] text-white py-14 -mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
            <div className="flex items-center gap-3">
              <BarChart3 size={28} />
              <div>
                <h1 className="text-2xl md:text-3xl font-extrabold">Dashboard Admin</h1>
                <p className="text-white/80 text-sm mt-0.5">Kelola aplikasi BatuJourney</p>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`${stat.bgLight} p-3 rounded-xl`}>
                      <Icon size={20} className={stat.textColor} />
                    </div>
                  </div>
                  <p className="text-gray-400 text-xs font-medium mb-1">{stat.title}</p>
                  <p className="text-3xl font-extrabold text-gray-900">{stat.value}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Booking terbaru */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Booking Terbaru</h2>
                <Link href="/admin/bookings" className="text-xs text-[#FF5A7A] hover:underline font-semibold flex items-center gap-1">
                  Lihat Semua <ChevronRight size={13} />
                </Link>
              </div>
              <div className="divide-y divide-gray-50">
                {loading ? (
                  <div className="p-6 space-y-3 animate-pulse">
                    {[1,2,3].map(i => <div key={i} className="h-12 bg-gray-50 rounded-xl" />)}
                  </div>
                ) : recentBookings.length === 0 ? (
                  <p className="text-center text-gray-400 text-sm py-10">Belum ada booking</p>
                ) : (
                  recentBookings.map((b) => (
                    <div key={b.id} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50/50 transition">
                      <div>
                        <p className="font-semibold text-gray-800 text-sm">{b.customerName}</p>
                        <p className="text-xs text-gray-400">{b.wisata?.name || `Wisata #${b.wisataId}`} · {b.totalTicket} tiket</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-gray-700">
                          Rp {b.totalPrice?.toLocaleString('id-ID') ?? '-'}
                        </span>
                        <StatusBadge status={b.paymentStatus} />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Quick menu */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="px-6 pt-5 pb-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Menu Cepat</h2>
              </div>
              <div className="p-4 space-y-2">
                {[
                  { label: 'Kelola Wisata', href: '/admin/wisata', icon: MapPin },
                  { label: 'Kelola Booking', href: '/admin/bookings', icon: Ticket },
                ].map((m) => {
                  const Icon = m.icon;
                  return (
                    <Link key={m.href} href={m.href}>
                      <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-pink-50 hover:text-[#FF5A7A] transition cursor-pointer group">
                        <div className="w-9 h-9 rounded-lg bg-gray-50 group-hover:bg-pink-100 flex items-center justify-center transition">
                          <Icon size={16} className="text-gray-500 group-hover:text-[#FF5A7A] transition" />
                        </div>
                        <span className="font-semibold text-sm text-gray-700 group-hover:text-[#FF5A7A] transition">{m.label}</span>
                        <ChevronRight size={14} className="ml-auto text-gray-300 group-hover:text-[#FF5A7A] transition" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </ProtectedRoute>
  );
}
