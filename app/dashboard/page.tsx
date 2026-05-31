'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { formatRupiah, formatDate } from '@/lib/utils';

interface LocalBooking {
  id: number;
  wisataName: string;
  totalTicket: number;
  totalPrice: number;
  visitDate: string;
  status?: string;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<LocalBooking[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('userBookings');
    if (stored) setBookings(JSON.parse(stored));
  }, []);

  if (!user) return null;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Pesanan Saya</h1>
      {bookings.length === 0 ? (
        <p className="text-gray-500">Belum ada booking. Yuk pesan tiket!</p>
      ) : (
        <div className="space-y-4">
          {bookings.map(b => (
            <div key={b.id} className="bg-white p-4 rounded shadow">
              <h2 className="font-bold text-lg">{b.wisataName}</h2>
              <p>Tiket: {b.totalTicket}</p>
              <p>Total: {formatRupiah(b.totalPrice)}</p>
              <p>Tanggal: {formatDate(b.visitDate)}</p>
              <span className={`inline-block mt-2 px-2 py-1 rounded-full text-xs ${b.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                {b.status || 'pending'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}