import api from '@/lib/axios';
import { Booking } from '@/types';

interface CreateBookingPayload {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  wisataId: number;
  totalTicket: number;
  visitDate: string;
}

export const bookingService = {
  async createBooking(payload: CreateBookingPayload): Promise<Booking> {
    const response = await api.post('/booking', payload);
    return response.data;
  },

  async getBookings(): Promise<Booking[]> {
    const response = await api.get('/booking');
    return response.data;
  },

  async getBookingById(id: number): Promise<Booking> {
    const response = await api.get(`/booking/${id}`);
    return response.data;
  },

  async uploadPaymentProof(id: number, formData: FormData): Promise<Booking> {
    const response = await api.put(`/booking/${id}/payment`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};
