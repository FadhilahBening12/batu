// Route through local proxy to avoid CORS. The proxy server-side forwards to Railway.
const BASE_URL = typeof window !== 'undefined'
  ? '/api/proxy'
  : 'https://uklbewisata-production.up.railway.app';

const getToken = (): string | null => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    // Pastikan token adalah string, bukan "undefined" atau "null"
    if (token && token !== 'undefined' && token !== 'null') {
      return token;
    }
  }
  return null;
};

async function authFetch(endpoint: string, options: RequestInit = {}) {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  
  // Salin headers dari options jika ada
  if (options.headers) {
    Object.assign(headers, options.headers);
  }
  
  // Tambahkan Authorization hanya jika token valid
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

// ========== AUTH ==========
export async function register(data: { name: string; email: string; password: string }) {
  const res = await fetch(`${BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Registrasi gagal');
  return res.json();
}

export async function login(data: { email: string; password: string }) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Login gagal');
  return res.json();
}

// ========== WISATA ==========
export async function getAllWisata() {
  return await authFetch('/wisata');
}

export async function getWisataById(id: number) {
  return await authFetch(`/wisata/${id}`);
}

export async function createWisata(formData: FormData) {
  const token = getToken();
  const res = await fetch(`${BASE_URL}/wisata`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });
  if (!res.ok) throw new Error('Gagal tambah wisata');
  return res.json();
}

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

export async function deleteWisata(id: number) {
  const token = getToken();
  const res = await fetch(`${BASE_URL}/wisata/${id}`, {
    method: 'DELETE',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!res.ok) throw new Error('Gagal hapus wisata');
  return res.json();
}

// ========== BOOKING ==========
export async function createBooking(data: {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  wisataId: number;
  totalTicket: number;
  visitDate: string;
}) {
  const res = await fetch(`${BASE_URL}/booking`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Gagal membuat booking');
  return res.json();
}

export async function getAllBookings() {
  return await authFetch('/booking');
}

export async function uploadPayment(bookingId: number, imageFile: File) {
  const formData = new FormData();
  formData.append('image', imageFile);
  const res = await fetch(`${BASE_URL}/booking/${bookingId}/payment`, {
    method: 'PUT',
    body: formData,
  });
  if (!res.ok) throw new Error('Gagal upload pembayaran');
  return res.json();
}