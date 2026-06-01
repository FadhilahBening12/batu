// app/api/my-bookings/route.ts
// =============================================
// API ROUTE: GET /api/my-bookings
// =============================================
// Proxy server-side ke Railway pakai ADMIN_TOKEN,
// lalu filter hasil berdasarkan email user yang login.
// Karena ini server-side, ADMIN_TOKEN aman (tidak terekspos ke browser).

import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://uklbewisata-production.up.railway.app';
const ADMIN_TOKEN = process.env.ADMIN_TOKEN;

export async function GET(req: NextRequest) {
  try {
    // Ambil email dari query param yang dikirim frontend
    // contoh: /api/my-bookings?email=user@gmail.com
    const { searchParams } = new URL(req.url);
    const email = searchParams.get('email');

    if (!ADMIN_TOKEN) {
      return NextResponse.json(
        { message: 'ADMIN_TOKEN belum diset di .env.local' },
        { status: 500 }
      );
    }

    // Fetch semua booking dari Railway pakai token ADMIN
    const res = await fetch(`${BACKEND_URL}/booking`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${ADMIN_TOKEN}`,
        'Content-Type': 'application/json',
      },
      // Tidak cache agar data selalu fresh
      cache: 'no-store',
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return NextResponse.json(
        { message: err.message || 'Gagal fetch booking dari server' },
        { status: res.status }
      );
    }

    const allBookings = await res.json();

    // Filter berdasarkan email user yang login
    // Kalau tidak ada email (ADMIN), return semua
    const filtered = email
      ? allBookings.filter((b: any) => b.customerEmail === email)
      : allBookings;

    return NextResponse.json(filtered);
  } catch (err: any) {
    return NextResponse.json(
      { message: err.message || 'Server error' },
      { status: 500 }
    );
  }
}