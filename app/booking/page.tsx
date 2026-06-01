'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { wisataService } from '@/services/wisataService';
import { bookingService } from '@/services/bookingService';
import { Wisata } from '@/types';
import { toast } from 'sonner';
import Image from 'next/image';
import { MapPin, Calendar, Users, User, Mail, Phone, ArrowLeft, Star } from 'lucide-react';
import Link from 'next/link';
import { getImageUrl } from '@/lib/utils';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

// ✅ Helper: simpan booking baru ke localStorage
function saveBookingToLocal(booking: any) {
  try {
    const existing = JSON.parse(localStorage.getItem('my_bookings') || '[]');
    // Hindari duplikat jika ID sudah ada
    const isDuplicate = existing.some((b: any) => b.id === booking.id);
    if (!isDuplicate) {
      existing.push(booking);
      localStorage.setItem('my_bookings', JSON.stringify(existing));
    }
  } catch {
    // Jika localStorage error, abaikan saja
  }
}

export default function BookingPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const wisataId = Number(searchParams.get('wisataId'));

  const [wisata, setWisata] = useState<Wisata | null>(null);
  const [loadingWisata, setLoadingWisata] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imgError, setImgError] = useState(false);

  const [form, setForm] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    totalTicket: 1,
    visitDate: '',
  });

  useEffect(() => {
    if (wisataId) fetchWisata();
  }, [wisataId]);

  const fetchWisata = async () => {
    try {
      const data = await wisataService.getWisataById(wisataId);
      setWisata(data);
    } catch {
      toast.error('Gagal memuat data wisata');
    } finally {
      setLoadingWisata(false);
    }
  };

  const totalHarga = wisata ? wisata.price * form.totalTicket : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wisataId) return toast.error('Pilih wisata terlebih dahulu');
    setIsSubmitting(true);
    try {
      const result = await bookingService.createBooking({
        customerName: form.customerName,
        customerEmail: form.customerEmail,
        customerPhone: form.customerPhone,
        wisataId,
        totalTicket: form.totalTicket,
        visitDate: form.visitDate,
      });

      // ✅ DIPERBAIKI: simpan data booking lengkap ke localStorage
      // supaya bisa ditampilkan di /my-booking tanpa butuh token ADMIN
      saveBookingToLocal({
        id: result.id,
        customerName: form.customerName,
        customerEmail: form.customerEmail,
        customerPhone: form.customerPhone,
        wisataId,
        totalTicket: form.totalTicket,
        visitDate: form.visitDate,
        totalPrice: totalHarga,
        paymentStatus: 'PENDING', // default saat baru booking
        wisata: {
          id: wisata?.id,
          name: wisata?.name,
          location: wisata?.location,
          price: wisata?.price,
          image: wisata?.image,
        },
        createdAt: new Date().toISOString(),
      });

      toast.success('Booking berhasil! Silakan lakukan pembayaran.');
      router.push(`/payment/${result.id}`);
    } catch (err: any) {
      toast.error(err?.message || 'Gagal membuat booking. Coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className={`${jakarta.className} min-h-screen bg-gray-50`}>
      {/* Header */}
      <section className="bg-[#FF5A7A] text-white py-10 -mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <Link href="/wisata" className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition">
            <ArrowLeft size={15} /> Kembali
          </Link>
          <h1 className="text-2xl md:text-3xl font-extrabold">Form Pemesanan Tiket</h1>
          <p className="text-white/80 text-sm mt-1">Isi data dengan benar untuk menyelesaikan pemesanan</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Form Pemesanan */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Data Pemesan</h2>
              <form id="booking-form" onSubmit={handleSubmit} className="space-y-5">
                {/* Nama */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nama Lengkap</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      id="booking-name"
                      type="text"
                      placeholder="Nama sesuai KTP"
                      value={form.customerName}
                      onChange={e => setForm({ ...form, customerName: e.target.value })}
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
                      id="booking-email"
                      type="email"
                      placeholder="Email aktif untuk konfirmasi"
                      value={form.customerEmail}
                      onChange={e => setForm({ ...form, customerEmail: e.target.value })}
                      required
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF5A7A] focus:ring-2 focus:ring-[#FF5A7A]/20 outline-none text-sm text-gray-800 placeholder:text-gray-400 transition"
                    />
                  </div>
                </div>

                {/* No Telepon */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">No. Telepon / WhatsApp</label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      id="booking-phone"
                      type="tel"
                      placeholder="08xxxxxxxxxx"
                      value={form.customerPhone}
                      onChange={e => setForm({ ...form, customerPhone: e.target.value })}
                      required
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF5A7A] focus:ring-2 focus:ring-[#FF5A7A]/20 outline-none text-sm text-gray-800 placeholder:text-gray-400 transition"
                    />
                  </div>
                </div>

                {/* Tanggal Kunjungan */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Tanggal Kunjungan</label>
                  <div className="relative">
                    <Calendar size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      id="booking-date"
                      type="date"
                      value={form.visitDate}
                      min={today}
                      onChange={e => setForm({ ...form, visitDate: e.target.value })}
                      required
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF5A7A] focus:ring-2 focus:ring-[#FF5A7A]/20 outline-none text-sm text-gray-800 transition"
                    />
                  </div>
                </div>

                {/* Jumlah Tiket */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Jumlah Tiket</label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setForm(f => ({ ...f, totalTicket: Math.max(1, f.totalTicket - 1) }))}
                      className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-[#FF5A7A] hover:text-[#FF5A7A] transition font-bold"
                    >−</button>
                    <span className="w-12 text-center font-bold text-xl text-gray-900">{form.totalTicket}</span>
                    <button
                      type="button"
                      onClick={() => setForm(f => ({ ...f, totalTicket: Math.min(20, f.totalTicket + 1) }))}
                      className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-[#FF5A7A] hover:text-[#FF5A7A] transition font-bold"
                    >+</button>
                    <span className="text-sm text-gray-400 ml-1">(Maks. 20 tiket)</span>
                  </div>
                </div>

                <button
                  id="booking-submit"
                  type="submit"
                  disabled={isSubmitting || !wisata}
                  className="w-full bg-[#FF5A7A] hover:bg-[#ff3d64] disabled:opacity-60 text-white rounded-xl py-3.5 font-bold text-sm transition-all active:scale-95 shadow-lg shadow-pink-100 mt-4"
                >
                  {isSubmitting ? 'Memproses...' : 'Konfirmasi Booking →'}
                </button>
              </form>
            </div>
          </div>

          {/* Ringkasan Pesanan */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-gray-100">
                <h3 className="font-bold text-gray-900">Ringkasan Pesanan</h3>
              </div>

              {loadingWisata ? (
                <div className="p-5 animate-pulse space-y-3">
                  <div className="h-32 bg-gray-100 rounded-xl" />
                  <div className="h-4 bg-gray-100 rounded w-3/4" />
                  <div className="h-4 bg-gray-100 rounded w-1/2" />
                </div>
              ) : wisata ? (
                <div className="p-5 space-y-4">
                  <div className="relative h-36 rounded-xl overflow-hidden bg-gray-100">
                    {getImageUrl(wisata.image) && !imgError ? (
                      <Image
                        src={getImageUrl(wisata.image)!}
                        alt={wisata.name}
                        fill
                        className="object-cover"
                        sizes="300px"
                        onError={() => setImgError(true)}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-pink-50">
                        <span className="text-[#FF5A7A] text-xs font-semibold">BatuJourney</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-900">{wisata.name}</h4>
                    <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                      <MapPin size={12} />
                      <span>{wisata.location}</span>
                    </div>
                    {wisata.rating && (
                      <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                        <Star size={12} className="fill-yellow-400 text-yellow-400" />
                        <span>{wisata.rating}</span>
                      </div>
                    )}
                  </div>

                  <div className="border-t border-gray-100 pt-3 space-y-2 text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>Harga/tiket</span>
                      <span className="font-semibold">Rp {wisata.price.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Jumlah tiket</span>
                      <span className="font-semibold">{form.totalTicket}</span>
                    </div>
                    {form.visitDate && (
                      <div className="flex justify-between text-gray-600">
                        <span>Tanggal</span>
                        <span className="font-semibold">
                          {new Date(form.visitDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                      </div>
                    )}
                    <div className="border-t border-gray-100 pt-2 flex justify-between">
                      <span className="font-bold text-gray-900">Total</span>
                      <span className="font-extrabold text-[#FF5A7A] text-lg">
                        Rp {totalHarga.toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-5 text-center text-gray-400 text-sm">
                  <p>Wisata tidak ditemukan</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}