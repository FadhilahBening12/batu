// lib/api.ts
// Route through local proxy to avoid CORS. The proxy server-side forwards to Railway.
const BASE_URL = typeof window !== 'undefined'
  ? '/api/proxy'
  : 'https://uklbewisata-production.up.railway.app';

const getToken = (): string | null => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token && token !== 'undefined' && token !== 'null') {
      return token;
    }
  }
  return null;
};

// Untuk endpoint yang butuh token ADMIN
async function authFetch(endpoint: string, options: RequestInit = {}) {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (options.headers) {
    Object.assign(headers, options.headers);
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    if (res.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (typeof window !== 'undefined') window.location.href = '/login';
    }
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message || `HTTP ${res.status}`);
  }
  return res.json();
}

// Untuk endpoint public (tidak butuh token)
async function publicFetch(endpoint: string, options: RequestInit = {}) {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message || `HTTP ${res.status}`);
  }
  return res.json();
}

// ========== AUTH ==========
export async function register(data: { name: string; email: string; password: string }) {
  return await publicFetch('/users', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function login(data: { email: string; password: string }) {
  return await publicFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// ========== WISATA ==========
// ✅ DIPERBAIKI: GET wisata adalah public, tidak perlu authFetch
export async function getAllWisata() {
  return await publicFetch('/wisata');
}

// ✅ DIPERBAIKI: GET wisata by id adalah public, tidak perlu authFetch
export async function getWisataById(id: number) {
  return await publicFetch(`/wisata/${id}`);
}

// Butuh token ADMIN
export async function createWisata(formData: FormData) {
  const token = getToken();
  const res = await fetch(`${BASE_URL}/wisata`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
    // ✅ Tidak set Content-Type — biarkan browser set boundary FormData otomatis
  });
  if (!res.ok) throw new Error('Gagal tambah wisata');
  return res.json();
}

// Butuh token ADMIN
export async function updateWisata(id: number, formData: FormData) {
  const token = getToken();
  const res = await fetch(`${BASE_URL}/wisata/${id}`, {
    method: 'PUT',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });
  if (!res.ok) throw new Error('Gagal update wisata');
  return res.json();
}

// Butuh token ADMIN
export async function deleteWisata(id: number) {
  return await authFetch(`/wisata/${id}`, { method: 'DELETE' });
}

// ========== BOOKING ==========
// Public
export async function createBooking(data: {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  wisataId: number;
  totalTicket: number;
  visitDate: string;
}) {
  return await publicFetch('/booking', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// Butuh token ADMIN
export async function getAllBookings() {
  return await authFetch('/booking');
}

// Butuh token ADMIN
export async function getBookingById(id: number) {
  return await authFetch(`/booking/${id}`);
}

// ✅ DIPERBAIKI: field name 'paymentMethod' + 'paymentProof' (bukan 'image')
// Public
export async function uploadPayment(
  bookingId: number,
  paymentMethod: string,
  paymentProofFile: File
) {
  const formData = new FormData();
  formData.append('paymentMethod', paymentMethod);
  formData.append('paymentProof', paymentProofFile);

  const res = await fetch(`${BASE_URL}/booking/${bookingId}/payment`, {
    method: 'PUT',
    body: formData,
    // ✅ Tidak set Content-Type — biarkan browser set boundary otomatis
  });
  if (!res.ok) throw new Error('Gagal upload pembayaran');
  return res.json();
}