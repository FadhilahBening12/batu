import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
});

export const registerSchema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter'),
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Password tidak cocok',
  path: ['confirmPassword'],
});

export const bookingSchema = z.object({
  customerName: z.string().min(3, 'Nama minimal 3 karakter'),
  customerEmail: z.string().email('Email tidak valid'),
  customerPhone: z.string().regex(/^08\d{8,}$/, 'Nomor HP tidak valid'),
  totalTicket: z.number().min(1, 'Minimal 1 tiket'),
  visitDate: z.string().min(1, 'Pilih tanggal kunjungan'),
});

export const wisataSchema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter'),
  description: z.string().min(10, 'Deskripsi minimal 10 karakter'),
  price: z.number().min(1000, 'Harga minimal 1000'),
  location: z.string().min(3, 'Lokasi minimal 3 karakter'),
  category: z.string().optional(),
  image: z.string().url('URL gambar tidak valid'),
});

export type LoginForm = z.infer<typeof loginSchema>;
export type RegisterForm = z.infer<typeof registerSchema>;
export type BookingForm = z.infer<typeof bookingSchema>;
export type WisataForm = z.infer<typeof wisataSchema>;
