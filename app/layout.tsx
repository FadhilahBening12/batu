import type { Metadata } from 'next';
import { Poppins, Inter } from 'next/font/google';
// @ts-ignore: side-effect import for global CSS
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Toaster } from 'sonner';
import ClientLayout from './ClientLayout';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'BatuJourney - Booking Wisata Kota Batu',
  description: 'Pesan tiket wisata Kota Batu dengan mudah dan aman',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={`${poppins.variable} ${inter.variable}`}>
        <ClientLayout>
          <Navbar />
          <main className="min-h-screen pt-16 md:pt-20">
            {children}
          </main>
          <Footer />
          <Toaster position="top-right" richColors />
        </ClientLayout>
      </body>
    </html>
  );
}