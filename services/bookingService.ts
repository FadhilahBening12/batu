import api from '@/lib/axios';
import { Booking } from '@/types';

interface CreateBookingPayload {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  wisataId: number;
  totalTicket: number;
  visitDate: string; // format: "YYYY-MM-DD"
}

export const bookingService = {
  // ✅ Public - tidak perlu token
  async createBooking(payload: CreateBookingPayload): Promise<Booking> {
    const response = await api.post('/booking', payload);
    return response.data;
  },

  // ✅ Butuh token ADMIN (otomatis dari interceptor axios)
  async getBookings(): Promise<Booking[]> {
    const response = await api.get('/booking');
    return response.data;
  },

  // ✅ Butuh token ADMIN
  async getBookingById(id: number): Promise<Booking> {
    const response = await api.get(`/booking/${id}`);
    return response.data;
  },

  // ✅ DIPERBAIKI: field name harus 'paymentMethod' + 'paymentProof' (bukan 'image')
  // Public - tidak perlu token
  async uploadPaymentProof(
    id: number,
    paymentMethod: string,
    paymentProofFile: File
  ): Promise<Booking> {
    const formData = new FormData();
    formData.append('paymentMethod', paymentMethod);   // ✅ field yang benar
    formData.append('paymentProof', paymentProofFile); // ✅ field yang benar (bukan 'image')

    const response = await api.put(`/booking/${id}/payment`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};