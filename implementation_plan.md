# BatuJourney — Full Feature Implementation Plan

## Overview

Beberapa fitur besar yang perlu dikerjakan:
1. **PDF Export bukti pembayaran** — sudah ada `TicketsPDF.tsx`, tapi perlu logo yang benar dan gambar bukti bayar ikut tampil
2. **Wisata listing** (`/wisata`) — sudah terhubung API, perlu pastikan gambar dari backend tampil tanpa error 404
3. **Dashboard rekomendasi** (`/` home page) — ubah dari data statis ke data dari API backend
4. **Wisata detail** (`/wisata/[id]`) — sudah pakai API, tapi perlu pastikan gambar benar
5. **Admin: kelola status booking** — admin bisa ubah status (PENDING → VERIFIED/REJECTED) secara eksplisit dari semua status, bukan hanya dari PENDING
6. **Image error fix** — path `/upload/` vs `/uploads/` tidak konsisten, perlu fix di semua tempat

---

## Masalah yang Ditemukan

### 1. Image 404 Error
Backend menyimpan gambar di path `/upload/<filename>` (tanpa "s"), tapi di beberapa tempat kode menggunakan `/uploads/` (dengan "s"):
- `payment/[bookingId]/page.tsx` line 306: `${BACKEND_URL}/uploads/${booking.paymentProof}` ❌
- `admin/bookings/page.tsx` line 245: `${BASE_URL}/upload/${selectedBooking.paymentProof}` ✅ (benar)
- `lib/utils.ts` `getImageUrl()` pakai `/upload/` ✅ (benar untuk wisata)

### 2. Home page masih pakai data statis
`app/page.tsx` — destinasi carousel dan search dropdown hardcoded (array `wisataBatu`). Perlu diganti dengan data dari backend.

### 3. Admin bookings — status change terbatas
`admin/bookings/page.tsx` hanya menampilkan tombol Verifikasi/Tolak jika status === PENDING. Admin tidak bisa mengubah booking yang sudah VERIFIED kembali ke status lain, dan fungsi `handleVerify` salah memanggil `uploadPaymentProof` (seharusnya ada endpoint khusus untuk update status).

> [!WARNING]
> Backend tidak mendokumentasikan endpoint khusus untuk update status booking dari admin. Kita perlu menggunakan endpoint `/booking/:id/payment` dengan FormData berisi field `status`. Perlu dicek apakah backend mendukung ini.

### 4. PDF — bukti pembayaran tidak tampil
`TicketsPDF.tsx` tidak menyertakan gambar bukti pembayaran dalam dokumen PDF, padahal itu data penting.

---

## Open Questions

> [!IMPORTANT]
> 1. Apakah backend `/booking/:id/payment` menerima field `status` untuk admin mengubah status? Atau ada endpoint terpisah seperti `/booking/:id/verify`? (Berdasarkan kode yang ada, sepertinya field `status` dikirim via FormData ke endpoint `/payment`)
> 2. Apakah field payment proof di backend adalah `/upload/<filename>` atau sudah full URL?

Karena tidak ada dokumentasi lebih lengkap, kita akan **tetap pakai endpoint `/booking/:id/payment`** dengan field `status` dan izinkan perubahan dari semua status (bukan hanya PENDING).

---

## Proposed Changes

### 1. Fix Image URL — `lib/utils.ts`

#### [MODIFY] [utils.ts](file:///d:/UKL%20Genap%20Frontend/uklgenap/lib/utils.ts)
- Pastikan `getImageUrl` pakai `/upload/` (tanpa s) konsisten

---

### 2. Fix Payment Proof Image — `app/payment/[bookingId]/page.tsx`

#### [MODIFY] [page.tsx](file:///d:/UKL%20Genap%20Frontend/uklgenap/app/payment/%5BbookingId%5D/page.tsx)
- Ganti `/uploads/` → `/upload/` pada baris 306

---

### 3. Fix PDF — `components/TicketsPDF.tsx`

#### [MODIFY] [TicketsPDF.tsx](file:///d:/UKL%20Genap%20Frontend/uklgenap/components/TicketsPDF.tsx)
- Tambahkan section bukti pembayaran di template PDF (gambar dengan `crossOrigin="anonymous"`)
- Pastikan URL gambar menggunakan `/upload/` yang benar
- Logo menggunakan text "BJ" inline agar tidak gagal load

---

### 4. Home page — data dari backend `app/page.tsx`

#### [MODIFY] [page.tsx](file:///d:/UKL%20Genap%20Frontend/uklgenap/app/page.tsx)
- Fetch wisata dari API saat komponen mount
- Tampilkan carousel rekomendasi menggunakan data backend (max 9 item)
- Search dropdown juga menggunakan data backend
- Gambar wisata menggunakan `getImageUrl()` + Next.js `<Image>` + fallback
- Link dari carousel ke `/wisata/:id` menggunakan id dari backend

---

### 5. Admin Bookings — Update Status semua kondisi

#### [MODIFY] [page.tsx](file:///d:/UKL%20Genap%20Frontend/uklgenap/app/admin/bookings/page.tsx)
- Tambahkan tombol ubah status untuk semua booking (bukan hanya PENDING)
- Admin bisa ubah ke VERIFIED / REJECTED / PENDING dari status apapun
- Perbaiki fungsi `handleVerify` — jangan panggil `uploadPaymentProof` (yang butuh file), tapi buat fungsi `updateBookingStatus` yang kirim `status` via FormData ke `/booking/:id/payment`

---

### 6. Proxy route — pastikan image dari Railway tidak 404

#### [MODIFY] [next.config.js](file:///d:/UKL%20Genap%20Frontend/uklgenap/next.config.js)
- Sudah ada `remotePatterns` untuk Railway, tapi perlu pastikan `unoptimized` atau `sizes` yang benar agar tidak gagal optimasi

---

## Verification Plan

### Automated
- Jalankan `npm run dev` dan pastikan tidak ada build error

### Manual
1. Buka `/wisata` — pastikan gambar wisata tampil dari backend
2. Buka `/wisata/:id` — pastikan gambar dan data tampil
3. Buka `/` (home) — pastikan carousel menampilkan data dari backend
4. Buka `/payment/:id` — coba download PDF, pastikan ada logo dan data lengkap
5. Buka `/admin/bookings` — pastikan admin bisa ubah status booking apapun
6. Cek console browser — tidak ada error gambar 404
