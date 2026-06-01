# BatuJourney Frontend - Struktur Komponen & Implementasi

## 📋 Overview
BatuJourney adalah website booking wisata modern untuk Kota Batu yang dibangun dengan Next.js 15, TypeScript, TailwindCSS, dan berbagai teknologi modern lainnya.

---

## 🏗️ Struktur Folder Project

```
uklgenap/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx           # Login page
│   │   └── register/
│   │       └── page.tsx           # Register page
│   ├── admin/
│   │   ├── dashboard/
│   │   │   └── page.tsx           # Admin dashboard
│   │   ├── wisata/
│   │   │   ├── page.tsx           # Wisata management list
│   │   │   ├── create/
│   │   │   │   └── page.tsx       # Create wisata
│   │   │   └── edit/[id]/
│   │   │       └── page.tsx       # Edit wisata
│   │   └── booking/
│   │       └── page.tsx           # Admin booking management
│   ├── wisata/
│   │   ├── page.tsx               # Wisata list page
│   │   └── [id]/
│   │       └── page.tsx           # Wisata detail page
│   ├── booking/
│   │   └── page.tsx               # Booking form page
│   ├── payment/
│   │   └── [id]/
│   │       └── page.tsx           # Payment upload page
│   ├── my-booking/
│   │   └── page.tsx               # User booking history
│   ├── layout.tsx                 # Root layout
│   ├── ClientLayout.tsx           # Client-side wrapper
│   ├── globals.css                # Global styles
│   └── page.tsx                   # Home/landing page
├── components/
│   ├── Button.tsx                 # Reusable button component
│   ├── Input.tsx                  # Reusable input component
│   ├── Card.tsx                   # Reusable card component
│   ├── Select.tsx                 # Reusable select component
│   ├── Textarea.tsx               # Reusable textarea component
│   ├── Badge.tsx                  # Status badge component
│   ├── Navbar.tsx                 # Navigation bar
│   ├── Footer.tsx                 # Footer
│   └── Loader.tsx                 # Loading states & skeleton
├── services/
│   ├── authService.ts             # Auth API calls
│   ├── wisataService.ts           # Wisata API calls
│   └── bookingService.ts          # Booking API calls
├── store/
│   └── authStore.ts               # Zustand auth store
├── lib/
│   └── axios.ts                   # Axios instance with interceptors
├── utils/
│   ├── validation.ts              # Zod schemas
│   └── helpers.ts                 # Helper functions
├── types/
│   └── index.ts                   # TypeScript interfaces
├── middleware.ts                  # Protected routes middleware
├── tailwind.config.js             # Tailwind configuration
├── tsconfig.json                  # TypeScript configuration
├── next.config.js                 # Next.js configuration
├── package.json                   # Dependencies
└── .env.local                     # Environment variables
```

---

## 🎨 Design System & Color Palette

### Colors
- **Primary Dark:** #14532D (rgb(20, 83, 45))
- **Primary Medium:** #166534 (rgb(22, 101, 52))
- **Primary Light:** #22C55E (rgb(34, 197, 94))
- **Accent Orange:** #F97316 (rgb(249, 115, 22))
- **Neutral White:** #FFFFFF
- **Neutral Gray:** #F5F5F5
- **Border Gray:** #D1D5DB
- **Text Dark:** #1E293B

### Typography
- **Heading:** Poppins (400, 500, 600, 700, 800)
- **Body:** Inter (400, 500, 600, 700)

---

## 📦 Tech Stack

### Frontend Framework
- **Next.js 15** - React framework dengan App Router
- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript

### Styling & Animation
- **TailwindCSS 3.4** - Utility-first CSS framework
- **Framer Motion 10** - Animation library
- **Lucide React** - Icon library

### Form & Validation
- **React Hook Form 7** - Form state management
- **Zod 3.22** - Schema validation

### State Management
- **Zustand 4.4** - Lightweight state management

### HTTP Client
- **Axios 1.6** - HTTP requests with interceptors

### UI & Feedback
- **Sonner 1.4** - Toast notifications

---

## 🚀 Component Documentation

### Base Components

#### Button
```tsx
<Button 
  variant="primary" | "secondary" | "outline" 
  size="sm" | "md" | "lg"
  loading={false}
  fullWidth={false}
>
  Click Me
</Button>
```

#### Input
```tsx
<Input 
  label="Email"
  type="email"
  placeholder="Enter email"
  error={error}
  helperText="Help text here"
/>
```

#### Card
```tsx
<Card 
  hover={true}
  onClick={() => {}}
  className="custom-class"
>
  Card content
</Card>
```

#### Select
```tsx
<Select 
  label="Category"
  options={[
    { value: '1', label: 'Option 1' },
    { value: '2', label: 'Option 2' }
  ]}
  error={error}
/>
```

#### Textarea
```tsx
<Textarea 
  label="Description"
  placeholder="Enter description"
  error={error}
/>
```

#### Badge
```tsx
<Badge variant="success" | "warning" | "error" | "info">
  Status
</Badge>
```

---

## 📡 API Integration

### Auth Service
```typescript
// services/authService.ts
await authService.login({ email, password })
await authService.register({ name, email, password, role })
await authService.getCurrentUser()
```

### Wisata Service
```typescript
// services/wisataService.ts
await wisataService.getAllWisata()
await wisataService.getWisataById(id)
await wisataService.createWisata(data)
await wisataService.updateWisata(id, data)
await wisataService.deleteWisata(id)
```

### Booking Service
```typescript
// services/bookingService.ts
await bookingService.createBooking(data)
await bookingService.getBookings()
await bookingService.getBookingById(id)
await bookingService.uploadPaymentProof(id, formData)
```

---

## 🔐 Authentication & Authorization

### Auth Store (Zustand)
```typescript
const { user, token, isAuthenticated, setAuth, logout, hydrate } = useAuthStore()
```

### Protected Routes (Middleware)
- Automatically redirects unauthenticated users to `/login`
- Validates token from localStorage
- Can be extended for role-based access control

### Token Management
- Stored in localStorage
- Sent as Bearer token in Authorization header
- Auto-logout on 401 response

---

## 🎯 Page Structure

### Public Pages
- `/` - Landing page dengan hero, destinasi populer, cara pemesanan
- `/wisata` - List wisata dengan filter & search
- `/wisata/[id]` - Detail wisata dengan booking CTA
- `/login` - Login form
- `/register` - Register form

### User Pages (Protected)
- `/booking` - Booking form
- `/payment/[id]` - Upload bukti pembayaran
- `/my-booking` - Riwayat booking user

### Admin Pages (Protected)
- `/admin/dashboard` - Dashboard dengan statistik
- `/admin/wisata` - CRUD wisata
- `/admin/wisata/create` - Create wisata
- `/admin/wisata/edit/[id]` - Edit wisata
- `/admin/booking` - Manage semua booking

---

## 🔧 Validation Schemas

### Login
```typescript
email: z.string().email()
password: z.string().min(6)
```

### Register
```typescript
name: z.string().min(3)
email: z.string().email()
password: z.string().min(6)
confirmPassword: z.string().refine((data) => data === password)
```

### Booking
```typescript
customerName: z.string().min(3)
customerEmail: z.string().email()
customerPhone: z.string().regex(/^08/)
totalTicket: z.number().min(1)
visitDate: z.string().min(1)
```

### Wisata
```typescript
name: z.string().min(3)
description: z.string().min(10)
price: z.number().min(1000)
location: z.string().min(3)
image: z.string().url()
```

---

## 📱 Responsive Design

### Breakpoints
- **Mobile:** < 768px - Hamburger navbar, stack layout, single column
- **Tablet:** 768px - 2 column grid
- **Desktop:** > 1024px - Full layout, 3 column grid

### Components Responsiveness
- All components use Tailwind responsive classes (sm:, md:, lg:)
- Navbar: Hamburger menu on mobile
- Cards: Grid adjusts based on screen size
- Forms: Full width on mobile, fitted on desktop

---

## 🎬 Animation Features

Using Framer Motion:
- **Fade Up** - Cards on page load
- **Fade In** - Elements on scroll
- **Hover Scale** - Buttons & interactive elements
- **Card Lift** - Elevation on hover
- **Page Transition** - Smooth navigation

---

## 📋 Form Implementation

Using React Hook Form + Zod:

```typescript
const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(schema)
})

<Input 
  {...register('fieldName')}
  error={errors.fieldName?.message}
/>
```

---

## 🎯 Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Setup
```bash
# .env.local
NEXT_PUBLIC_API_BASE_URL=https://uklbewisata-production.up.railway.app
```

### 3. Run Development Server
```bash
npm run dev
```

Buka [https://uklbewisata-production.up.railway.app/](https://uklbewisata-production.up.railway.app/R)

### 4. Build untuk Production
```bash
npm run build
npm start
```

---

## ✨ Key Features

✅ Modern & responsive design
✅ Authentication & authorization
✅ Complete CRUD for wisata
✅ Booking & payment flow
✅ Admin dashboard
✅ Real API integration
✅ Form validation with Zod
✅ Toast notifications
✅ Smooth animations
✅ Loading states & skeleton
✅ Protected routes
✅ TypeScript type safety

---

## 🚨 Common Patterns

### Protected Page Component
```typescript
'use client'
import { useAuthStore } from '@/store/authStore'

export default function ProtectedPage() {
  const { isAuthenticated, user } = useAuthStore()
  
  if (!isAuthenticated) return <Loader />
  
  return <div>Protected content</div>
}
```

### Fetching Data
```typescript
'use client'
import { useEffect, useState } from 'react'
import { wisataService } from '@/services/wisataService'

export default function Page() {
  const [data, setData] = useState(null)
  
  useEffect(() => {
    wisataService.getAllWisata().then(setData).catch(console.error)
  }, [])
  
  return <div>{/* render data */}</div>
}
```

### Form Submission
```typescript
const { handleSubmit, register, formState: { errors } } = useForm({
  resolver: zodResolver(schema)
})

const onSubmit = async (data) => {
  try {
    const result = await service.action(data)
    toast.success('Success!')
  } catch (error) {
    toast.error(error.message)
  }
}

<form onSubmit={handleSubmit(onSubmit)}>
  {/* form fields */}
</form>
```

---

## 📝 Notes

- Semua komponen menggunakan `'use client'` directive untuk client-side rendering
- Token disimpan di localStorage dan dikirim via Authorization header
- Middleware melindungi routes yang memerlukan authentication
- Animasi menggunakan Framer Motion untuk UX yang smooth
- Design mengikuti PRD dengan color palette yang telah ditentukan
- Responsive design mencakup mobile, tablet, dan desktop
- Form validation menggunakan Zod untuk type-safety

---

Struktur ini siap untuk dikembangkan lebih lanjut dengan semua halaman yang diperlukan sesuai PRD.
