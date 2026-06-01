'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // ✅ import untuk router
import { useAuthStore } from '@/store/authStore';
import { Menu, X, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/wisata', label: 'Jelajah' },
  { href: '#', label: 'Bantuan' },
];

const pillOutline = {
  padding: '6px 18px',
  borderRadius: '9999px',
  fontSize: '13px',
  fontWeight: 500,
  border: '1.5px solid #F9A8D4',
  color: '#BE185D',
  background: 'transparent',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
};

const pillFilled = {
  padding: '6px 18px',
  borderRadius: '9999px',
  fontSize: '13px',
  fontWeight: 600,
  border: '1.5px solid #EC4899',
  color: '#fff',
  background: '#EC4899',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
};

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { user, isAuthenticated, logout } = useAuthStore();
  const router = useRouter(); // ✅ inisialisasi router

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const checkScreenSize = () => setIsMobile(window.innerWidth < 768);
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  useEffect(() => {
    if (scrolled) setIsMobileMenuOpen(false);
  }, [scrolled]);

  const handleLogout = () => {
    logout();
    router.push('/login'); // ✅ pakai router.push, lebih cepat dari window.location
  };

  // Logo component
  const Logo = ({ size = 32 }: { size?: number }) => (
    <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
      <img src="/logo.svg" alt="Logo" style={{ height: size, width: 'auto' }} />
    </Link>
  );

  // Desktop nav links
  const DesktopNavLinks = () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
      {NAV_LINKS.map(({ href, label }) => (
        <Link
          key={label}
          href={href}
          style={{
            fontSize: '14px',
            fontWeight: 500,
            color: '#3D3D3D',
            textDecoration: 'none',
            borderBottom: '2px solid transparent',
            paddingBottom: '4px',
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#EC4899';
            e.currentTarget.style.borderBottomColor = '#EC4899';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = '#3D3D3D';
            e.currentTarget.style.borderBottomColor = 'transparent';
          }}
        >
          {label}
        </Link>
      ))}
    </div>
  );

  // Desktop auth buttons
  const DesktopAuth = () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      {isAuthenticated ? (
        <>
          {user?.role === 'ADMIN' && (
            <Link href="/admin/dashboard">
              <button style={pillOutline}>Dashboard Admin</button>
            </Link>
          )}
          {user?.role === 'USER' && (
            <Link href="/my-booking">
              <button style={pillOutline}>My Booking</button>
            </Link>
          )}
          <button
            onClick={handleLogout}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#BBBBBB',
              display: 'flex',
              alignItems: 'center',
              padding: 6,
              borderRadius: '50%',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#EF4444')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#BBBBBB')}
            title="Keluar"
          >
            <LogOut size={17} />
          </button>
        </>
      ) : (
        <>
          {/* ✅ TAMBAHKAN prefetch */}
          <Link href="/login" prefetch>
            <button
              style={pillOutline}
              onMouseEnter={(e) => (e.currentTarget.style.background = '#FCE7F3')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              Masuk
            </button>
          </Link>
          {/* ✅ TAMBAHKAN prefetch */}
          <Link href="/register" prefetch>
            <button
              style={pillFilled}
              onMouseEnter={(e) => (e.currentTarget.style.background = '#BE185D')}
              onMouseLeave={(e) => (e.currentTarget.style.background = '#EC4899')}
            >
              Daftar
            </button>
          </Link>
        </>
      )}
    </div>
  );

  // Mobile menu content
  const MobileMenu = () => (
    <div style={{ padding: '16px 0 20px', borderTop: '1px solid #FCE7F3', marginTop: 4 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {NAV_LINKS.map(({ href, label }) => (
          <Link
            key={label}
            href={href}
            onClick={() => setIsMobileMenuOpen(false)}
            style={{
              display: 'block',
              padding: '10px 12px',
              borderRadius: 12,
              fontSize: 14,
              fontWeight: 500,
              color: '#3D3D3D',
              textDecoration: 'none',
              transition: 'all 0.15s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#FCE7F3';
              e.currentTarget.style.color = '#EC4899';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#3D3D3D';
            }}
          >
            {label}
          </Link>
        ))}
        <div style={{ paddingTop: 8, marginTop: 4, borderTop: '1px solid #FCE7F3' }}>
          {isAuthenticated ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {user?.role === 'ADMIN' && (
                <Link href="/admin/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                  <button style={{ ...pillOutline, width: '100%', textAlign: 'center', padding: '10px 16px' }}>
                    Dashboard Admin
                  </button>
                </Link>
              )}
              {user?.role === 'USER' && (
                <Link href="/my-booking" onClick={() => setIsMobileMenuOpen(false)}>
                  <button style={{ ...pillOutline, width: '100%', textAlign: 'center', padding: '10px 16px' }}>
                    My Booking
                  </button>
                </Link>
              )}
              <button
                onClick={handleLogout}
                style={{
                  background: 'none',
                  border: '1.5px solid #FCA5A5',
                  borderRadius: 9999,
                  padding: '10px 16px',
                  width: '100%',
                  textAlign: 'center',
                  fontSize: 13,
                  fontWeight: 500,
                  color: '#EF4444',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#FEF2F2')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                Keluar
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {/* ✅ TAMBAHKAN prefetch untuk mobile juga */}
              <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} prefetch>
                <button style={{ ...pillOutline, width: '100%', textAlign: 'center', padding: '10px 16px' }}>
                  Masuk 
                </button>
              </Link>
              <Link href="/register" onClick={() => setIsMobileMenuOpen(false)} prefetch>
                <button style={{ ...pillFilled, width: '100%', textAlign: 'center', padding: '10px 16px' }}>
                  Daftar
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Desktop navbar content (full width)
  const DesktopNavbar = () => (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
        <Logo size={32} />
        <DesktopNavLinks />
        <DesktopAuth />
      </div>
    </div>
  );

  // Mobile navbar content (logo + menu button)
  const MobileNavbar = () => (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        <Logo size={32} />
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#6B6B6B',
            display: 'flex',
            alignItems: 'center',
            padding: 6,
          }}
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {isMobileMenuOpen && <MobileMenu />}
    </div>
  );

  // Normal solid navbar (when not scrolled)
  const NormalNavbar = () => (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: '#FFFFFF',
        borderBottom: '1px solid #FCE7F3',
        boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
      }}
    >
      {isMobile ? <MobileNavbar /> : <DesktopNavbar />}
    </motion.nav>
  );

  // Floating capsule navbar (when scrolled)
  const FloatingNavbar = () => (
    <motion.nav
      initial={{ opacity: 0, y: -20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      style={{
        position: 'fixed',
        top: 16,
        left: 16,
        right: 16,
        zIndex: 50,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          width: '100%',
          background: '#FFFFFF',
          borderRadius: 60,
          boxShadow: '0 8px 28px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.02)',
          border: '1px solid #FCE7F3',
          padding: '8px 20px',
          pointerEvents: 'auto',
        }}
      >
        {isMobile ? <MobileNavbar /> : <DesktopNavbar />}
      </div>
    </motion.nav>
  );

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        * {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
      `}</style>
      {/* ✅ UBAH mode="wait" menjadi mode="sync" (atau dihapus) */}
      <AnimatePresence mode="sync">
        {!scrolled && <NormalNavbar />}
        {scrolled && <FloatingNavbar />}
      </AnimatePresence>
      <div style={{ height: 68 }} />
    </>
  );
}