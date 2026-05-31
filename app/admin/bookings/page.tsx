'use client';

import { useEffect, useState } from 'react';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { motion } from 'framer-motion';
import { bookingService } from '@/services/bookingService';
import { Booking } from '@/types';
import { toast } from 'sonner';
import ProtectedRoute from '@/components/ProtectedRoute';
import { getImageUrl } from '@/lib/utils';
import {
  CheckCircle, XCircle, Clock, Eye, Image as ImageIcon,
  Users, Calendar, CreditCard, Phone, Mail, MapPin, RefreshCw
} from 'lucide-react';
import Image from 'next/image';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

const BASE_URL = 'https://uklbewisata-production.up.railway.app';

const StatusBadge = ({ status }: { status: string }) => {
  if (status === 'VERIFIED')
    return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-100"><CheckCircle size={11} />Terverifikasi</span>;
  if (status === 'REJECTED')
    return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-100"><XCircle size={11} />Ditolak</span>;
  return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-yellow-50 text-yellow-700 border border-yellow-100"><Clock size={11} />Menunggu</span>;
};

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'VERIFIED' | 'REJECTED'>('ALL');

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const data = await bookingService.getBookings();
      setBookings(data);
    } catch (err) {
      console.error(err);
      toast.error('Gagal memuat data booking');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  const handleVerify = async (id: number, action: 'verify' | 'reject') => {
    setActionLoading(true);
    try {
      // Use the payment endpoint with a status field
      const formData = new FormData();
      formData.append('status', action === 'verify' ? 'VERIFIED' : 'REJECTED');
      await bookingService.uploadPaymentProof(id, formData);
      toast.success(action === 'verify' ? 'Pembayaran diverifikasi!' : 'Booking ditolak');
      setSelectedBooking(null);
      fetchBookings();
    } catch {
      toast.error('Gagal memproses. Coba lagi.');
    } finally {
      setActionLoading(false);
    }
  };

  const filtered = filter === 'ALL' ? bookings : bookings.filter(b => b.paymentStatus === filter);

  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.paymentStatus === 'PENDING').length,
    verified: bookings.filter(b => b.paymentStatus === 'VERIFIED').length,
    rejected: bookings.filter(b => b.paymentStatus === 'REJECTED').length,
  };

  return (
    <ProtectedRoute allowedRoles={['ADMIN']}>
      <div className={`${jakarta.className} min-h-screen bg-gray-50`}>
        {/* Header */}
        <section className="bg-[#FF5A7A] text-white py-14 -mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
            <h1 className="text-2xl md:text-3xl font-extrabold">Kelola Booking</h1>
            <p className="text-white/80 text-sm mt-1">Verifikasi pembayaran dan kelola semua booking</p>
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
                <p className={`text-3xl font-extrabold ${s.color}`}>{loading ? '...' : s.value}</p>
              </div>
            ))}
          </div>

          {/* Filter + Refresh */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex gap-2 flex-wrap">
              {(['ALL', 'PENDING', 'VERIFIED', 'REJECTED'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    filter === f
                      ? 'bg-[#FF5A7A] text-white shadow-md'
                      : 'bg-white border border-gray-200 text-gray-600 hover:border-[#FF5A7A] hover:text-[#FF5A7A]'
                  }`}
                >
                  {f === 'ALL' ? 'Semua' : f === 'PENDING' ? 'Menunggu' : f === 'VERIFIED' ? 'Terverifikasi' : 'Ditolak'}
                  {f !== 'ALL' && (
                    <span className="ml-1.5 opacity-70">
                      ({f === 'PENDING' ? stats.pending : f === 'VERIFIED' ? stats.verified : stats.rejected})
                    </span>
                  )}
                </button>
              ))}
            </div>
            <button
              onClick={fetchBookings}
              className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#FF5A7A] transition font-medium"
            >
              <RefreshCw size={13} /> Refresh
            </button>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {loading ? (
              <div className="p-6 space-y-3 animate-pulse">
                {[1,2,3,4].map(i => <div key={i} className="h-14 bg-gray-50 rounded-xl" />)}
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
                          {new Date(b.visitDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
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
        {selectedBooking && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-auto shadow-2xl"
            >
              <div className="bg-gradient-to-r from-[#FF5A7A] to-[#ff8fa3] p-5 text-white rounded-t-2xl">
                <h2 className="font-extrabold text-lg">Detail Booking #{selectedBooking.id}</h2>
                <p className="text-white/80 text-sm">{selectedBooking.customerName}</p>
              </div>

              <div className="p-5 space-y-4">
                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2 text-gray-600"><Mail size={14} className="text-[#FF5A7A]" /><span className="break-all">{selectedBooking.customerEmail}</span></div>
                  <div className="flex items-center gap-2 text-gray-600"><Phone size={14} className="text-[#FF5A7A]" /><span>{selectedBooking.customerPhone}</span></div>
                  <div className="flex items-center gap-2 text-gray-600"><MapPin size={14} className="text-[#FF5A7A]" /><span>{selectedBooking.wisata?.name || `Wisata #${selectedBooking.wisataId}`}</span></div>
                  <div className="flex items-center gap-2 text-gray-600"><Calendar size={14} className="text-[#FF5A7A]" /><span>{new Date(selectedBooking.visitDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span></div>
                  <div className="flex items-center gap-2 text-gray-600"><Users size={14} className="text-[#FF5A7A]" /><span>{selectedBooking.totalTicket} tiket</span></div>
                  <div className="flex items-center gap-2 text-gray-600"><CreditCard size={14} className="text-[#FF5A7A]" /><span className="font-bold text-[#FF5A7A]">Rp {selectedBooking.totalPrice?.toLocaleString('id-ID')}</span></div>
                </div>

                {/* Status */}
                <div className="flex items-center gap-2 pt-1">
                  <span className="text-xs text-gray-400 font-medium">Status Pembayaran:</span>
                  <StatusBadge status={selectedBooking.paymentStatus} />
                </div>

                {/* Payment Proof */}
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-2 flex items-center gap-1">
                    <ImageIcon size={13} /> Bukti Pembayaran
                  </p>
                  {selectedBooking.paymentProof ? (
                    <div className="relative h-48 rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                      <Image
                        src={`${BASE_URL}/upload/${selectedBooking.paymentProof}`}
                        alt="Bukti Pembayaran"
                        fill
                        className="object-contain"
                        sizes="500px"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center text-xs text-gray-400">
                        {selectedBooking.paymentProof}
                      </div>
                    </div>
                  ) : (
                    <div className="h-24 rounded-xl bg-gray-50 border border-dashed border-gray-200 flex items-center justify-center">
                      <p className="text-xs text-gray-400">Belum ada bukti pembayaran</p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                  {selectedBooking.paymentStatus === 'PENDING' && (
                    <>
                      <button
                        onClick={() => handleVerify(selectedBooking.id, 'verify')}
                        disabled={actionLoading}
                        className="flex-1 bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white rounded-xl py-2.5 font-bold text-sm transition flex items-center justify-center gap-1.5"
                      >
                        <CheckCircle size={15} /> Verifikasi
                      </button>
                      <button
                        onClick={() => handleVerify(selectedBooking.id, 'reject')}
                        disabled={actionLoading}
                        className="flex-1 bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white rounded-xl py-2.5 font-bold text-sm transition flex items-center justify-center gap-1.5"
                      >
                        <XCircle size={15} /> Tolak
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => setSelectedBooking(null)}
                    className="flex-1 border border-gray-200 text-gray-600 hover:border-[#FF5A7A] hover:text-[#FF5A7A] rounded-xl py-2.5 font-bold text-sm transition"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}