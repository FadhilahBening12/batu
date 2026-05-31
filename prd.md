# PRODUCT REQUIREMENT DOCUMENT (PRD)

# BatuJourney — Website Booking Wisata Kota Batu

---

# 1. PROJECT OVERVIEW

## Nama Project

BatuJourney

## Jenis Project

Website Booking Tiket Wisata Kota Batu

## Platform

Web Application (Responsive)

## Framework

Next.js App Router

## Tujuan Project

Membangun website wisata modern dan interaktif yang memungkinkan pengguna untuk:

* Melihat destinasi wisata
* Melakukan booking tiket
* Upload bukti pembayaran
* Mengelola data wisata melalui dashboard admin

Project ini dibuat untuk memenuhi seluruh target dan kriteria penilaian UKL Frontend Rekayasa Perangkat Lunak.

---

# 2. OBJECTIVE

Website harus:

* Modern
* Responsive
* Interaktif
* Menggunakan API backend nyata
* Memiliki authentication & authorization
* Memiliki CRUD
* Memiliki transaction flow
* Mobile friendly
* Production ready

---

# 3. TARGET USER

## USER

Pengunjung website yang ingin:

* Melihat wisata
* Booking tiket
* Upload payment
* Melihat riwayat booking

## ADMIN

Petugas/admin yang:

* Mengelola data wisata
* Melihat booking
* Memverifikasi pembayaran

---

# 4. TECH STACK

## FRONTEND

* Next.js 15 App Router
* TypeScript
* TailwindCSS
* Axios
* Framer Motion
* React Hook Form
* Zod Validation
* Zustand
* Shadcn UI
* Lucide React
* Sonner Toast

---

# 5. DESIGN STYLE

## DESIGN CONCEPT

Modern Tourism UI

## VISUAL STYLE

* Clean
* Fresh
* Interactive
* Rounded UI
* Soft shadow
* Floating elements
* Smooth animation

---

# 6. COLOR PALETTE

Mengikuti desain landing page yang diberikan.

## PRIMARY COLORS

* Dark Green → #14532D
* Medium Green → #166534
* Light Green → #22C55E

## ACCENT

* Orange → #F97316

## NEUTRAL

* White → #FFFFFF
* Soft Gray → #F5F5F5
* Border Gray → #D1D5DB
* Dark Text → #1E293B

---

# 7. TYPOGRAPHY

## FONT

* Heading → Poppins
* Body → Inter

## STYLE

* Bold heading
* Semi rounded typography
* High readability

---

# 8. WEBSITE FEATURES

# USER FEATURES

## Authentication

* Register
* Login
* Logout

## Wisata

* View wisata
* Search wisata
* Detail wisata

## Booking

* Booking tiket
* Pilih tanggal kunjungan
* Input jumlah tiket

## Payment

* Upload bukti pembayaran

## User History

* Riwayat booking

---

# ADMIN FEATURES

## Dashboard

* Statistik wisata
* Statistik booking
* Statistik user

## CRUD Wisata

* Tambah wisata
* Edit wisata
* Hapus wisata
* Detail wisata

## Booking Management

* View booking
* View payment proof

---

# 9. ROLE SYSTEM

## USER ROLE

Hak akses:

* Booking wisata
* Upload payment
* Melihat booking sendiri

## ADMIN ROLE

Hak akses:

* CRUD wisata
* View semua booking
* Dashboard admin

---

# 10. API BACKEND INTEGRATION

## BASE URL

https://uklbewisata-production.up.railway.app

---

# AUTH API

## REGISTER

POST /users

Request:
{
"name": "user",
"email": "[user@gmail.com](mailto:user@gmail.com)",
"password": "123456",
"role": "USER"
}

---

## LOGIN

POST /auth/login

Request:
{
"email": "[user@gmail.com](mailto:user@gmail.com)",
"password": "123456"
}

---

# WISATA API

## GET ALL WISATA

GET /wisata

## GET DETAIL WISATA

GET /wisata/:id

## ADD WISATA

POST /wisata

## EDIT WISATA

PUT /wisata/:id

## DELETE WISATA

DELETE /wisata/:id

---

# BOOKING API

## CREATE BOOKING

POST /booking

Request:
{
"customerName": "admin",
"customerEmail": "[admin@gmail.com](mailto:admin@gmail.com)",
"customerPhone": "08123456789",
"wisataId": 1,
"totalTicket": 2,
"visitDate": "2026-05-30"
}

---

## GET BOOKING

GET /booking

## GET BOOKING DETAIL

GET /booking/:id

## PAYMENT

PUT /booking/:id/payment

---

# 11. PAGE STRUCTURE

# PUBLIC PAGE

## Landing Page

Route:
/

Isi:

* Navbar
* Hero
* Search wisata
* Destinasi populer
* Promo section
* Booking steps
* Testimonials
* CTA section
* Footer

---

## Login

Route:
/login

Isi:

* Form login
* Validation
* Remember me
* Redirect dashboard

---

## Register

Route:
/register

Isi:

* Form register
* Validation
* Role default USER

---

## Wisata List

Route:
/wisata

Isi:

* Grid wisata
* Search
* Filter kategori
* Pagination

---

## Detail Wisata

Route:
/wisata/[id]

Isi:

* Gambar wisata
* Deskripsi
* Harga
* Booking CTA

---

# USER PAGE

## Booking Page

Route:
/booking

Isi:

* Form booking
* Pilih tanggal
* Total tiket
* Total harga otomatis

---

## Payment Page

Route:
/payment/[id]

Isi:

* Upload bukti pembayaran
* Preview image
* Submit payment

---

## My Booking

Route:
/my-booking

Isi:

* Riwayat booking
* Status payment
* Detail wisata

---

# ADMIN PAGE

## Admin Dashboard

Route:
/admin/dashboard

Isi:

* Statistik
* Recent booking
* Summary card

---

## Admin Wisata

Route:
/admin/wisata

Isi:

* Table wisata
* Search
* Edit
* Delete

---

## Add Wisata

Route:
/admin/wisata/create

Isi:

* Upload gambar
* Nama wisata
* Harga
* Deskripsi

---

## Edit Wisata

Route:
/admin/wisata/edit/[id]

Isi:

* Update wisata

---

## Admin Booking

Route:
/admin/booking

Isi:

* Table booking
* Payment proof
* Customer data

---

# 12. UI COMPONENTS

## GLOBAL COMPONENTS

* Navbar
* Footer
* Sidebar
* Modal
* Button
* Input
* Select
* Textarea
* Table
* Card
* Badge
* Toast
* Loader
* Pagination

---

# 13. ANIMATION

Menggunakan Framer Motion.

## Animation List

* Fade up
* Fade in
* Hover scale
* Card lift
* Floating image
* Smooth transition
* Page transition

---

# 14. RESPONSIVE DESIGN

## BREAKPOINT

### Mobile

< 768px

### Tablet

768px

### Desktop

> 1024px

---

# RESPONSIVE RULES

## Mobile

* Hamburger navbar
* Stack layout
* Single column card

## Tablet

* 2 column grid

## Desktop

* Full layout

---

# 15. FORM VALIDATION

Menggunakan:

* React Hook Form
* Zod

## VALIDATION

* Email format
* Password minimum
* Required field
* Number only
* Date validation

---

# 16. STATE MANAGEMENT

Menggunakan Zustand.

## GLOBAL STATE

* User auth
* Token
* Modal
* Booking state

---

# 17. AUTHENTICATION FLOW

## LOGIN FLOW

Login → Save Token → Redirect Dashboard

## LOGOUT FLOW

Remove Token → Redirect Login

---

# 18. AUTHORIZATION FLOW

## ADMIN ONLY

* Dashboard
* CRUD wisata
* Booking management

## USER ONLY

* Booking
* Payment

---

# 19. TOKEN MANAGEMENT

## STORAGE

LocalStorage / Cookies

## HEADER

Authorization: Bearer TOKEN

---

# 20. PROTECTED ROUTE

Menggunakan:
middleware.ts

Fungsi:

* Redirect unauthorized
* Protect admin route
* Protect user route

---

# 21. TRANSACTION FLOW

## USER FLOW

Landing →
Login/Register →
Pilih Wisata →
Booking →
Payment →
Success

---

## ADMIN FLOW

Login →
Dashboard →
CRUD Wisata →
View Booking

---

# 22. LOADING STATE

## Loading UI

* Skeleton card
* Spinner button
* Page loader

---

# 23. FEEDBACK SYSTEM

## SUCCESS

* Toast success

## ERROR

* Toast error

## WARNING

* Modal confirmation

---

# 24. LANDING PAGE DETAIL

# NAVBAR

Isi:

* Logo
* Home
* Jelajah
* Bantuan
* Login/Register

---

# HERO SECTION

Isi:

* Background wisata
* Headline besar
* Search bar
* CTA button
* Floating image card

---

# DESTINASI POPULER

Isi:

* Card wisata
* Harga
* Lokasi
* Rating

---

# PROMO SECTION

Isi:

* Banner promo
* CTA

---

# BOOKING STEPS

Isi:

1. Cari wisata
2. Booking
3. Scan QR

---

# TESTIMONIALS

Isi:

* Carousel review
* User avatar

---

# CTA SECTION

Isi:
Ajakan booking

---

# FOOTER

Isi:

* Navigasi
* Informasi
* Newsletter
* Kontak

---

# 25. FILE STRUCTURE

src/
├── app/
├── components/
├── services/
├── hooks/
├── store/
├── utils/
├── types/
├── lib/
├── middleware.ts

---

# 26. SERVICES STRUCTURE

## authService.ts

* login
* register

## wisataService.ts

* getWisata
* getWisataById
* addWisata
* updateWisata
* deleteWisata

## bookingService.ts

* createBooking
* paymentBooking
* getBooking

---

# 27. SECURITY

## SECURITY SYSTEM

* Protected route
* Token validation
* Role validation

---

# 28. INTERACTIVE UI

## INTERACTIVE FEATURES

* Smooth hover
* Animated button
* Floating hero image
* Interactive card
* Auto carousel
* Search realtime

---

# 29. PERFORMANCE

## OPTIMIZATION

* Image optimization
* Lazy loading
* Dynamic import
* Skeleton loading

---

# 30. DEPLOYMENT

## PLATFORM

Vercel

## ENVIRONMENT

.env.local

---

# 31. TARGET UKL YANG TERPENUHI

## AUTHENTICATION

✅ Register
✅ Login
✅ Logout
✅ Token Management

## AUTHORIZATION

✅ Protected Route
✅ Role-based UI

## CRUD INTERFACE

✅ Create
✅ Read
✅ Update
✅ Delete

## TRANSACTION LOGIC

✅ Booking
✅ Payment
✅ Status Flow

## API INTEGRATION

✅ Consume backend API

## RESPONSIVE DESIGN

✅ Mobile Friendly

## INTERACTIVE UI

✅ Animation
✅ Toast
✅ Modal
✅ Validation

---

# 32. FINAL RESULT

Website harus:

* Modern
* Clean
* Interactive
* Fully responsive
* API integrated
* Production ready
* Memenuhi seluruh target frontend UKL
* Mengikuti desain landing page yang diberikan
* Menggunakan backend API yang diberikan
* Memiliki role admin dan user
* Memiliki booking dan payment flow lengkap

END OF PRD
