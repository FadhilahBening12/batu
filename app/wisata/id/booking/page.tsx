'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getWisataById, createBooking } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function BookingPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const router = useRouter();
  const [wisata, setWisata] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [totalTicket, setTotalTicket] = useState(1);
  const [visitDate, setVisitDate] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getWisataById(Number(id))
      .then(setWisata)
      .finally(() => setLoading(false));
  }, [id]);

  const handleBooking = async () => {
    if (!user) {
      toast.error('Silakan login dulu');
      router.push('/login');
      return;
    }
    if (!customerPhone || !visitDate) {
      toast.error('Isi nomor HP dan tanggal kunjungan');
      return;
    }
    setSubmitting(true);
    try {
      const booking = await createBooking({
        customerName: user.name,
        customerEmail: user.email,
        customerPhone,
        wisataId: Number(id),
        totalTicket,
        visitDate,
      });
      // Simpan ke localStorage untuk dashboard user
      const existing = JSON.parse(localStorage.getItem('userBookings') || '[]');
      existing.push({
        id: booking.id,
        wisataName: wisata.name,
        totalTicket,
        totalPrice: wisata.price * totalTicket,
        visitDate,
        status: 'pending',
      });
      localStorage.setItem('userBookings', JSON.stringify(existing));
      toast.success('Booking berhasil! Silakan upload bukti pembayaran');
      router.push(`/payment/${booking.id}`);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold">Booking {wisata.name}</h1>
      <div className="space-y-4 mt-4">
        <div><label>Nama</label><input className="input-field" value={user?.name || ''} disabled /></div>
        <div><label>Email</label><input className="input-field" value={user?.email || ''} disabled /></div>
        <div><label>No. HP</label><input className="input-field" value={customerPhone} onChange={e => setCustomerPhone(e.target.value)} required /></div>
        <div><label>Jumlah Tiket</label><input type="number" min="1" className="input-field" value={totalTicket} onChange={e => setTotalTicket(Number(e.target.value))} /></div>
        <div><label>Tanggal Kunjungan</label><input type="date" className="input-field" value={visitDate} onChange={e => setVisitDate(e.target.value)} required /></div>
        <button onClick={handleBooking} disabled={submitting} className="btn-primary w-full">
          {submitting ? 'Memproses...' : 'Buat Booking'}
        </button>
      </div>
    </div>
  );
}