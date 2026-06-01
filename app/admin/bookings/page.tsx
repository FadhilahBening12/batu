'use client';

import { useEffect, useState } from 'react';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { motion, AnimatePresence } from 'framer-motion';
import { Booking } from '@/types';
import { toast } from 'sonner';
import ProtectedRoute from '@/components/ProtectedRoute';
import {
  CheckCircle, XCircle, Clock, Eye, Image as ImageIcon,
  Users, Calendar, CreditCard, Phone, Mail, MapPin, RefreshCw, X,
} from 'lucide-react';
import Image from 'next/image';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  'https://uklbewisata-production.up.railway.app';

type BookingStatus = 'PENDING' | 'VERIFIED' | 'REJECTED';

const StatusBadge = ({ status }: { status: string }) => {
  if (status === 'VERIFIED')
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-100">
        <CheckCircle size={11} />Terverifikasi
      </span>
    );
  if (status === 'REJECTED')
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-100">
        <XCircle size={11} />Ditolak
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-yellow-50 text-yellow-700 border border-yellow-100">
      <Clock size={11} />Menunggu
    </span>
  );
};

const getToken = (): string | null => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token && token !== 'undefined' && token !== 'null') return token;
  }
  return null;
};

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [filter, setFilter] = useState<'ALL' | BookingStatus>('ALL');

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const token = getToken();
      const res = await fetch('/api/proxy/booking', {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error('Gagal fetch booking');
      const data = await res.json();
      setBookings(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      toast.error('Gagal memuat data booking');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  /**
   * Update status booking via endpoint /booking/:id/payment
   * Admin mengirim field `status` + `paymentMethod` (opsional, pakai nilai lama)
   */
  const handleUpdateStatus = async (id: number, newStatus: BookingStatus) => {
    setActionLoading(true);
    try {
      const token = getToken();
      const formData = new FormData();
      formData.append('status', newStatus);
      // Backend mungkin butuh paymentMethod — kirim placeholder agar tidak error
      formData.append('paymentMethod', 'ADMIN_UPDATE');

      const res = await fetch(`/api/proxy/booking/${id}/payment`, {
        method: 'PUT',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `HTTP ${res.status}`);
      }

      const statusLabel =
        newStatus === 'VERIFIED'
          ? 'Terverifikasi ✅'
          : newStatus === 'REJECTED'
          ? 'Ditolak ❌'
          : 'Menunggu ⏳';

      toast.success(`Status booking #${id} diubah ke ${statusLabel}`);

      // Update local state agar tidak perlu refetch
      setBookings((prev) =>
        prev.map((b) =>
          b.id === id ? { ...b, paymentStatus: newStatus } : b
        )
      );
      if (selectedBooking?.id === id) {
        setSelectedBooking((prev) =>
          prev ? { ...prev, paymentStatus: newStatus } : prev
        );
      }
    } catch (err: any) {
      toast.error(err?.message || 'Gagal memperbarui status. Coba lagi.');
    } finally {
      setActionLoading(false);
    }
  };

  const filtered =
    filter === 'ALL' ? bookings : bookings.filter((b) => b.paymentStatus === filter);

  const stats = {
    total: bookings.length,
    pending: bookings.filter((b) => b.paymentStatus === 'PENDING').length,
    verified: bookings.filter((b) => b.paymentStatus === 'VERIFIED').length,
    rejected: bookings.filter((b) => b.paymentStatus === 'REJECTED').length,
  };

  return (
    <ProtectedRoute allowedRoles={['ADMIN']}>
      <div className={`${jakarta.className} min-h-screen bg-gray-50`}>
        {/* Header */}
        <section className="bg-[#FF5A7A] text-white py-14 -mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
            <h1 className="text-2xl md:text-3xl font-extrabold">Kelola Booking</h1>
            <p className="text-white/80 text-sm mt-1">
              Verifikasi pembayaran dan kelola semua booking
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Total Booking', value: stats.total, color: 'text-gray-800', bg: 'bg-white' },
              { label: 'Menunggu', value: stats.pending, color: 'text-yellow-600', bg: 'bg-yellow-50' },
              { label: 'Terverifikasi', value: stats.verified, color: 'text-green-600', bg: 'bg-green-50' },
              { label: 'Ditolak', value: stats.rejected, color: 'text-red-600', bg: 'bg-red-50' },
            ].map((s) => (
              <div key={s.label} className={`${s.bg} rounded-2xl border border-gray-100 shadow-sm p-4`}>
                <p className="text-xs text-gray-400 font-medium mb-1">{s.label}</p>
                <p className={`text-3xl font-extrabold ${s.color}`}>
                  {loading ? '...' : s.value}
                </p>
              </div>
            ))}
          </div>

          {/* Filter + Refresh */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex gap-2 flex-wrap">
              {(['ALL', 'PENDING', 'VERIFIED', 'REJECTED'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    filter === f
                      ? 'bg-[#FF5A7A] text-white shadow-md'
                      : 'bg-white border border-gray-200 text-gray-600 hover:border-[#FF5A7A] hover:text-[#FF5A7A]'
                  }`}
                >
                  {f === 'ALL'
                    ? 'Semua'
                    : f === 'PENDING'
                    ? 'Menunggu'
                    : f === 'VERIFIED'
                    ? 'Terverifikasi'
                    : 'Ditolak'}
                  {f !== 'ALL' && (
                    <span className="ml-1.5 opacity-70">
                      (
                      {f === 'PENDING'
                        ? stats.pending
                        : f === 'VERIFIED'
                        ? stats.verified
                        : stats.rejected}
                      )
                    </span>
                  )}
                </button>
              ))}
            </div>
            <button
              onClick={fetchBookings}
              className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#FF5A7A] transition font-medium border border-gray-200 rounded-xl px-3 py-2"
            >
              <RefreshCw size={13} /> Refresh
            </button>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {loading ? (
              <div className="p-6 space-y-3 animate-pulse">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-14 bg-gray-50 rounded-xl" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-4xl mb-3">📋</p>
                <p className="text-gray-400 text-sm">Tidak ada booking untuk filter ini</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500">ID</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500">Pemesan</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500">Wisata</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500">Tanggal</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500">Tiket</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500">Total</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500">Status</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filtered.map((b, i) => (
                      <motion.tr
                        key={b.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.04 }}
                        className="hover:bg-gray-50/50 transition"
                      >
                        <td className="px-5 py-4 text-xs text-gray-400 font-mono">#{b.id}</td>
                        <td className="px-5 py-4">
                          <p className="text-sm font-semibold text-gray-800">{b.customerName}</p>
                          <p className="text-xs text-gray-400">{b.customerEmail}</p>
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-600">
                          {b.wisata?.name || `Wisata #${b.wisataId}`}
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-600">
                          {new Date(b.visitDate).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-600">{b.totalTicket}</td>
                        <td className="px-5 py-4 text-sm font-bold text-[#FF5A7A]">
                          Rp {b.totalPrice?.toLocaleString('id-ID') ?? '-'}
                        </td>
                        <td className="px-5 py-4">
                          <StatusBadge status={b.paymentStatus} />
                        </td>
                        <td className="px-5 py-4">
                          <button
                            onClick={() => setSelectedBooking(b)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-[#FF5A7A] transition border border-gray-200 hover:border-[#FF5A7A] rounded-lg px-3 py-1.5"
                          >
                            <Eye size={12} /> Detail
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* Detail Modal */}
        <AnimatePresence>
          {selectedBooking && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-auto shadow-2xl"
              >
                {/* Modal Header */}
                <div className="bg-gradient-to-r from-[#FF5A7A] to-[#ff8fa3] p-5 text-white rounded-t-2xl flex items-start justify-between">
                  <div>
                    <h2 className="font-extrabold text-lg">Detail Booking #{selectedBooking.id}</h2>
                    <p className="text-white/80 text-sm">{selectedBooking.customerName}</p>
                  </div>
                  <button
                    onClick={() => setSelectedBooking(null)}
                    className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="p-5 space-y-4">
                  {/* Info Grid */}
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Mail size={14} className="text-[#FF5A7A]" />
                      <span className="break-all">{selectedBooking.customerEmail}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone size={14} className="text-[#FF5A7A]" />
                      <span>{selectedBooking.customerPhone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin size={14} className="text-[#FF5A7A]" />
                      <span>{selectedBooking.wisata?.name || `Wisata #${selectedBooking.wisataId}`}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar size={14} className="text-[#FF5A7A]" />
                      <span>
                        {new Date(selectedBooking.visitDate).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users size={14} className="text-[#FF5A7A]" />
                      <span>{selectedBooking.totalTicket} tiket</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <CreditCard size={14} className="text-[#FF5A7A]" />
                      <span className="font-bold text-[#FF5A7A]">
                        Rp {selectedBooking.totalPrice?.toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>

                  {/* Current Status */}
                  <div className="flex items-center gap-2 pt-1">
                    <span className="text-xs text-gray-400 font-medium">Status Saat Ini:</span>
                    <StatusBadge status={selectedBooking.paymentStatus} />
                  </div>

                  {/* Payment Proof */}
                  <div>
                    <p className="text-xs font-semibold text-gray-500 mb-2 flex items-center gap-1">
                      <ImageIcon size={13} /> Bukti Pembayaran
                    </p>
                    {selectedBooking.paymentProof ? (
                      <div className="relative h-52 rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                        <Image
                          src={`${BASE_URL}/upload/${selectedBooking.paymentProof}`}
                          alt="Bukti Pembayaran"
                          fill
                          unoptimized
                          className="object-contain"
                          sizes="500px"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                        <div className="absolute bottom-2 right-2">
                          <a
                            href={`${BASE_URL}/upload/${selectedBooking.paymentProof}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs bg-white/90 backdrop-blur text-[#FF5A7A] font-semibold px-3 py-1 rounded-full border border-[#FF5A7A]/30 hover:bg-pink-50 transition"
                          >
                            Buka Gambar ↗
                          </a>
                        </div>
                      </div>
                    ) : (
                      <div className="h-24 rounded-xl bg-gray-50 border border-dashed border-gray-200 flex items-center justify-center">
                        <p className="text-xs text-gray-400">Belum ada bukti pembayaran</p>
                      </div>
                    )}
                  </div>

                  {/* ── Ubah Status — Admin bisa pilih dari semua status ── */}
                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wide">
                      Ubah Status Booking
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() => handleUpdateStatus(selectedBooking.id, 'VERIFIED')}
                        disabled={actionLoading || selectedBooking.paymentStatus === 'VERIFIED'}
                        className={`flex flex-col items-center gap-1.5 rounded-xl py-3 font-bold text-xs transition-all ${
                          selectedBooking.paymentStatus === 'VERIFIED'
                            ? 'bg-green-50 text-green-600 border-2 border-green-200 cursor-default'
                            : 'bg-white border-2 border-gray-200 text-gray-600 hover:border-green-400 hover:text-green-600 hover:bg-green-50 active:scale-95'
                        } disabled:opacity-50`}
                      >
                        <CheckCircle size={18} className="text-green-500" />
                        Verifikasi
                        {selectedBooking.paymentStatus === 'VERIFIED' && (
                          <span className="text-[10px] font-normal opacity-70">✓ Aktif</span>
                        )}
                      </button>

                      <button
                        onClick={() => handleUpdateStatus(selectedBooking.id, 'PENDING')}
                        disabled={actionLoading || selectedBooking.paymentStatus === 'PENDING'}
                        className={`flex flex-col items-center gap-1.5 rounded-xl py-3 font-bold text-xs transition-all ${
                          selectedBooking.paymentStatus === 'PENDING'
                            ? 'bg-yellow-50 text-yellow-600 border-2 border-yellow-200 cursor-default'
                            : 'bg-white border-2 border-gray-200 text-gray-600 hover:border-yellow-400 hover:text-yellow-600 hover:bg-yellow-50 active:scale-95'
                        } disabled:opacity-50`}
                      >
                        <Clock size={18} className="text-yellow-500" />
                        Menunggu
                        {selectedBooking.paymentStatus === 'PENDING' && (
                          <span className="text-[10px] font-normal opacity-70">✓ Aktif</span>
                        )}
                      </button>

                      <button
                        onClick={() => handleUpdateStatus(selectedBooking.id, 'REJECTED')}
                        disabled={actionLoading || selectedBooking.paymentStatus === 'REJECTED'}
                        className={`flex flex-col items-center gap-1.5 rounded-xl py-3 font-bold text-xs transition-all ${
                          selectedBooking.paymentStatus === 'REJECTED'
                            ? 'bg-red-50 text-red-600 border-2 border-red-200 cursor-default'
                            : 'bg-white border-2 border-gray-200 text-gray-600 hover:border-red-400 hover:text-red-600 hover:bg-red-50 active:scale-95'
                        } disabled:opacity-50`}
                      >
                        <XCircle size={18} className="text-red-500" />
                        Tolak
                        {selectedBooking.paymentStatus === 'REJECTED' && (
                          <span className="text-[10px] font-normal opacity-70">✓ Aktif</span>
                        )}
                      </button>
                    </div>
                    {actionLoading && (
                      <p className="text-center text-xs text-gray-400 mt-3 animate-pulse">
                        Memperbarui status...
                      </p>
                    )}
                  </div>

                  {/* Close */}
                  <button
                    onClick={() => setSelectedBooking(null)}
                    className="w-full border border-gray-200 text-gray-600 hover:border-[#FF5A7A] hover:text-[#FF5A7A] rounded-xl py-2.5 font-bold text-sm transition"
                  >
                    Tutup
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </ProtectedRoute>
  );
}