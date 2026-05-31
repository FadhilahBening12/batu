'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { bookingService } from '@/services/bookingService';
import { Booking } from '@/types';
import { toast } from 'sonner';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { Upload, CheckCircle, ArrowLeft, Calendar, MapPin, Users, CreditCard, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

export default function PaymentPage() {
  const { bookingId } = useParams();
  const router = useRouter();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loadingBooking, setLoadingBooking] = useState(true);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchBooking();
  }, [bookingId]);

  const fetchBooking = async () => {
    try {
      const data = await bookingService.getBookingById(Number(bookingId));
      setBooking(data);
    } catch (err) {
      console.error('Gagal memuat booking', err);
    } finally {
      setLoadingBooking(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 5 * 1024 * 1024) {
      toast.error('Ukuran file maksimal 5MB');
      return;
    }
    setFile(f);
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(f);
  };

  const handleUpload = async () => {
    if (!file) return toast.error('Pilih foto bukti pembayaran terlebih dahulu');
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      await bookingService.uploadPaymentProof(Number(bookingId), formData);
      setSuccess(true);
      toast.success('Bukti pembayaran berhasil dikirim!');
      setTimeout(() => router.push('/my-booking'), 2000);
    } catch (err: any) {
      toast.error(err?.message || 'Gagal mengirim bukti pembayaran');
    } finally {
      setLoading(false);
    }
  };

  const BANK_INFO = [
    { bank: 'BCA', norek: '1234567890', atas: 'BatuJourney' },
    { bank: 'Mandiri', norek: '0987654321', atas: 'BatuJourney' },
    { bank: 'BNI', norek: '1122334455', atas: 'BatuJourney' },
  ];

  return (
    <div className={`${jakarta.className} min-h-screen bg-gray-50`}>
      {/* Header */}
      <section className="bg-[#FF5A7A] text-white py-10 -mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <Link href="/my-booking" className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition">
            <ArrowLeft size={15} /> My Booking
          </Link>
          <h1 className="text-2xl md:text-3xl font-extrabold">Upload Bukti Pembayaran</h1>
          <p className="text-white/80 text-sm mt-1">Selesaikan pembayaran dan kirim bukti transfer</p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">

        {/* Ringkasan Booking */}
        {loadingBooking ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 animate-pulse space-y-3">
            <div className="h-5 bg-gray-100 rounded w-1/2" />
            <div className="h-4 bg-gray-100 rounded w-3/4" />
            <div className="h-4 bg-gray-100 rounded w-2/3" />
          </div>
        ) : booking ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-4">Ringkasan Booking #{booking.id}</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin size={15} className="text-[#FF5A7A]" />
                <span>{booking.wisata?.name || `Wisata #${booking.wisataId}`}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar size={15} className="text-[#FF5A7A]" />
                <span>{new Date(booking.visitDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Users size={15} className="text-[#FF5A7A]" />
                <span>{booking.totalTicket} tiket</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <CreditCard size={15} className="text-[#FF5A7A]" />
                <span className="font-bold text-[#FF5A7A]">Rp {booking.totalPrice?.toLocaleString('id-ID')}</span>
              </div>
            </div>
          </div>
        ) : null}

        {/* Info Rekening */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-bold text-gray-900 mb-4">Transfer ke Rekening Berikut</h2>
          <div className="space-y-3">
            {BANK_INFO.map((b) => (
              <div key={b.bank} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-bold text-gray-900 text-sm">{b.bank}</p>
                  <p className="text-xs text-gray-500">a/n {b.atas}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono font-bold text-gray-800">{b.norek}</p>
                  <button
                    onClick={() => { navigator.clipboard.writeText(b.norek); toast.success('Nomor rekening disalin!'); }}
                    className="text-xs text-[#FF5A7A] hover:underline mt-0.5"
                  >
                    Salin
                  </button>
                </div>
              </div>
            ))}
          </div>
          {booking && (
            <div className="mt-4 p-3 bg-pink-50 rounded-xl">
              <p className="text-sm font-semibold text-[#FF5A7A]">
                Transfer tepat: Rp {booking.totalPrice?.toLocaleString('id-ID')}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">Jumlah transfer harus sesuai untuk verifikasi otomatis</p>
            </div>
          )}
        </div>

        {/* Upload Bukti */}
        {success ? (
          <div className="bg-white rounded-2xl border border-green-100 shadow-sm p-8 text-center">
            <CheckCircle size={56} className="text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Bukti Terkirim!</h3>
            <p className="text-gray-500 text-sm">Admin akan memverifikasi pembayaran Anda dalam 1×24 jam.</p>
            <p className="text-gray-400 text-xs mt-2">Mengalihkan ke My Booking...</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-5">Upload Bukti Transfer</h2>

            {/* Drop zone */}
            <label
              htmlFor="payment-proof"
              className="block border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center cursor-pointer hover:border-[#FF5A7A] hover:bg-pink-50/30 transition group"
            >
              {preview ? (
                <div className="relative h-48 rounded-xl overflow-hidden">
                  <Image src={preview} alt="Preview" fill className="object-contain" sizes="500px" />
                </div>
              ) : (
                <>
                  <ImageIcon size={40} className="mx-auto text-gray-300 group-hover:text-[#FF5A7A] transition mb-3" />
                  <p className="text-sm font-semibold text-gray-600 group-hover:text-[#FF5A7A] transition">
                    Klik atau drag foto bukti transfer
                  </p>
                  <p className="text-xs text-gray-400 mt-1">JPG, PNG, WEBP · Maks. 5MB</p>
                </>
              )}
              <input
                id="payment-proof"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {file && (
              <p className="text-xs text-gray-500 mt-2 text-center">
                File: <span className="font-semibold text-gray-800">{file.name}</span> ({(file.size / 1024).toFixed(0)} KB)
              </p>
            )}

            <button
              id="upload-payment"
              onClick={handleUpload}
              disabled={loading || !file}
              className="w-full mt-5 bg-[#FF5A7A] hover:bg-[#ff3d64] disabled:opacity-50 text-white rounded-xl py-3.5 font-bold text-sm transition-all active:scale-95 shadow-lg shadow-pink-100 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Mengirim...
                </>
              ) : (
                <>
                  <Upload size={16} /> Kirim Bukti Pembayaran
                </>
              )}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}