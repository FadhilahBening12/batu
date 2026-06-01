'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { Booking } from '@/types';
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Users,
  CreditCard,
  CheckCircle,
  Clock,
  XCircle,
  Upload,
  Phone,
  Mail,
  User,
  Ticket,
  Image as ImageIcon,
  RefreshCw,
} from 'lucide-react';
import TicketPDFButton from '@/components/TicketsPDF';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

const BACKEND_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  'https://uklbewisata-production.up.railway.app';

async function fetchBookingById(id: number): Promise<Booking | null> {
  try {
    const res = await fetch('/api/my-bookings');
    if (!res.ok) return null;
    const all: Booking[] = await res.json();
    return all.find((b) => b.id === id) ?? null;
  } catch {
    return null;
  }
}

const StatusConfig: Record<
  string,
  { label: string; cls: string; bar: string; icon: JSX.Element; desc: string }
> = {
  VERIFIED: {
    label: 'Terverifikasi',
    cls: 'bg-green-50 text-green-700 border-green-200',
    bar: 'bg-green-400',
    icon: <CheckCircle size={15} className="text-green-500" />,
    desc: 'Pembayaran kamu sudah dikonfirmasi oleh admin.',
  },
  PENDING: {
    label: 'Menunggu Verifikasi',
    cls: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    bar: 'bg-yellow-400',
    icon: <Clock size={15} className="text-yellow-500" />,
    desc: 'Pembayaran sedang diverifikasi oleh admin (1×24 jam).',
  },
  REJECTED: {
    label: 'Ditolak',
    cls: 'bg-red-50 text-red-700 border-red-200',
    bar: 'bg-red-400',
    icon: <XCircle size={15} className="text-red-500" />,
    desc: 'Pembayaran ditolak. Silakan upload ulang bukti transfer.',
  },
  SUCCESS: {
    label: 'Berhasil',
    cls: 'bg-green-50 text-green-700 border-green-200',
    bar: 'bg-green-400',
    icon: <CheckCircle size={15} className="text-green-500" />,
    desc: 'Booking berhasil dikonfirmasi.',
  },
};

const SkeletonDetail = () => (
  <div className="animate-pulse space-y-6">
    <div className="h-8 bg-gray-100 rounded-xl w-1/3" />
    <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
      <div className="h-5 bg-gray-100 rounded w-1/4" />
      <div className="h-4 bg-gray-100 rounded w-2/3" />
      <div className="h-4 bg-gray-100 rounded w-1/2" />
      <div className="h-4 bg-gray-100 rounded w-3/4" />
    </div>
    <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
      <div className="h-5 bg-gray-100 rounded w-1/4" />
      <div className="h-4 bg-gray-100 rounded w-1/2" />
    </div>
  </div>
);

export default function BookingDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadBooking();
  }, [id]);

  const loadBooking = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchBookingById(Number(id));
      if (!data) throw new Error('Booking tidak ditemukan');
      setBooking(data);
    } catch (err: any) {
      setError(err.message || 'Gagal memuat detail booking');
    } finally {
      setLoading(false);
    }
  };

  const rawStatus = (booking as any)?.status || booking?.paymentStatus || 'PENDING';
  const statusCfg = StatusConfig[rawStatus] || StatusConfig['PENDING'];

  return (
    <div className={`${jakarta.className} min-h-screen bg-gray-50`}>
      {/* Header */}
      <section className="bg-[#FF5A7A] text-white py-10 -mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <Link
            href="/my-booking"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition"
          >
            <ArrowLeft size={15} /> Kembali ke My Booking
          </Link>
          <div className="flex items-center gap-3">
            <Ticket size={26} />
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold">
                Detail Booking {booking ? `#${booking.id}` : ''}
              </h1>
              <p className="text-white/80 text-sm mt-0.5">
                Informasi lengkap pesanan wisatamu
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-5">
        {loading ? (
          <SkeletonDetail />
        ) : error ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="text-5xl mb-4">⚠️</div>
            <p className="text-gray-600 font-semibold mb-2">{error}</p>
            <button
              onClick={loadBooking}
              className="mt-4 inline-flex items-center gap-2 bg-[#FF5A7A] hover:bg-[#ff3d64] text-white rounded-full px-6 py-2.5 text-sm font-bold transition-all active:scale-95"
            >
              <RefreshCw size={14} /> Coba Lagi
            </button>
          </motion.div>
        ) : booking ? (
          <>
            {/* Status Banner */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className={`flex items-start gap-3 p-4 rounded-2xl border ${statusCfg.cls}`}
            >
              <div className="mt-0.5">{statusCfg.icon}</div>
              <div>
                <p className="font-bold text-sm">{statusCfg.label}</p>
                <p className="text-xs mt-0.5 opacity-80">{statusCfg.desc}</p>
              </div>
            </motion.div>

            {/* Info Wisata */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
            >
              <div className={`h-1.5 ${statusCfg.bar}`} />
              <div className="p-6">
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-3">
                  Informasi Wisata
                </p>
                <h2 className="text-xl font-extrabold text-gray-900 mb-4">
                  {booking.wisata?.name || `Wisata #${booking.wisataId}`}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <InfoRow
                    icon={<MapPin size={15} className="text-[#FF5A7A]" />}
                    label="Lokasi"
                    value={booking.wisata?.location || '-'}
                  />
                  <InfoRow
                    icon={<Calendar size={15} className="text-[#FF5A7A]" />}
                    label="Tanggal Kunjungan"
                    value={new Date(booking.visitDate).toLocaleDateString('id-ID', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  />
                  <InfoRow
                    icon={<Users size={15} className="text-[#FF5A7A]" />}
                    label="Jumlah Tiket"
                    value={`${booking.totalTicket} tiket`}
                  />
                  <InfoRow
                    icon={<CreditCard size={15} className="text-[#FF5A7A]" />}
                    label="Total Harga"
                    value={`Rp ${booking.totalPrice?.toLocaleString('id-ID')}`}
                    valueClass="font-extrabold text-[#FF5A7A]"
                  />
                </div>
              </div>
            </motion.div>

            {/* Info Pemesan */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
            >
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-3">
                Data Pemesan
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <InfoRow
                  icon={<User size={15} className="text-[#FF5A7A]" />}
                  label="Nama"
                  value={booking.customerName}
                />
                <InfoRow
                  icon={<Mail size={15} className="text-[#FF5A7A]" />}
                  label="Email"
                  value={booking.customerEmail}
                />
                <InfoRow
                  icon={<Phone size={15} className="text-[#FF5A7A]" />}
                  label="No. HP"
                  value={booking.customerPhone}
                />
                <InfoRow
                  icon={<Clock size={15} className="text-[#FF5A7A]" />}
                  label="Tanggal Booking"
                  value={new Date(booking.createdAt).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                />
              </div>
            </motion.div>

            {/* Info Pembayaran */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
            >
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-3">
                Pembayaran
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <InfoRow
                  icon={<CreditCard size={15} className="text-[#FF5A7A]" />}
                  label="Metode"
                  value={(booking as any).paymentMethod || '-'}
                />
                <InfoRow
                  icon={statusCfg.icon}
                  label="Status"
                  value={statusCfg.label}
                  valueClass={
                    rawStatus === 'VERIFIED' || rawStatus === 'SUCCESS'
                      ? 'text-green-600 font-bold'
                      : rawStatus === 'REJECTED'
                      ? 'text-red-600 font-bold'
                      : 'text-yellow-600 font-bold'
                  }
                />
              </div>

              {booking.paymentProof ? (
                <div className="mt-4">
                  <p className="text-xs text-gray-400 font-semibold mb-2">Bukti Transfer</p>
                  <div className="relative w-full max-w-sm h-48 rounded-xl overflow-hidden border border-gray-100">
                    <img
                      src={`${BACKEND_URL}/upload/${booking.paymentProof}`}
                      alt="Bukti pembayaran"
                      className="w-full h-full object-contain bg-gray-50"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  </div>
                </div>
              ) : (
                <div className="mt-4 flex items-center gap-2 p-3 bg-gray-50 rounded-xl">
                  <ImageIcon size={15} className="text-gray-300" />
                  <p className="text-xs text-gray-400">Belum ada bukti pembayaran</p>
                </div>
              )}
            </motion.div>

            {/* ── Action Buttons ─────────────────────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              {(rawStatus === 'PENDING' || rawStatus === 'REJECTED') && (
                <Link href={`/payment/${booking.id}`} className="flex-1">
                  <button className="w-full inline-flex items-center justify-center gap-2 bg-[#FF5A7A] hover:bg-[#ff3d64] text-white rounded-xl py-3.5 font-bold text-sm transition-all active:scale-95 shadow-lg shadow-pink-100">
                    <Upload size={15} />
                    {rawStatus === 'REJECTED' ? 'Upload Ulang Bukti' : 'Upload Bukti Pembayaran'}
                  </button>
                </Link>
              )}

              {/* ── PDF Download Button (always shown) ── */}
              <div className="flex-1">
                <TicketPDFButton booking={booking} rawStatus={rawStatus} />
              </div>

              <Link href="/my-booking" className="flex-1">
                <button className="w-full inline-flex items-center justify-center gap-2 border border-gray-200 text-gray-600 hover:border-[#FF5A7A] hover:text-[#FF5A7A] rounded-xl py-3.5 font-bold text-sm transition-all">
                  <ArrowLeft size={15} /> Kembali ke My Booking
                </button>
              </Link>
            </motion.div>
          </>
        ) : null}
      </section>
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
  valueClass = '',
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  valueClass?: string;
}) {
  return (
    <div className="flex items-start gap-2.5 p-3 bg-gray-50 rounded-xl">
      <div className="mt-0.5 shrink-0">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs text-gray-400 font-medium">{label}</p>
        <p className={`text-sm text-gray-800 font-semibold mt-0.5 break-words ${valueClass}`}>
          {value}
        </p>
      </div>
    </div>
  );
}