'use client';

import { useRef, useState } from 'react';
import { Booking } from '@/types';
import { Download, Loader2 } from 'lucide-react';

interface TicketPDFProps {
  booking: Booking;
  rawStatus: string;
}

const STATUS_MAP: Record<string, { label: string; color: string; bg: string }> = {
  VERIFIED: { label: 'Terverifikasi', color: '#16a34a', bg: '#dcfce7' },
  PENDING:  { label: 'Menunggu Verifikasi', color: '#ca8a04', bg: '#fef9c3' },
  REJECTED: { label: 'Ditolak', color: '#dc2626', bg: '#fee2e2' },
  SUCCESS:  { label: 'Berhasil', color: '#16a34a', bg: '#dcfce7' },
};

const BACKEND_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  'https://uklbewisata-production.up.railway.app';

export default function TicketPDFButton({ booking, rawStatus }: TicketPDFProps) {
  const ticketRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);

  const statusInfo = STATUS_MAP[rawStatus] || STATUS_MAP['PENDING'];

  const formatDate = (date: string | Date) =>
    new Date(date).toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

  const formatDateTime = (date: string | Date) =>
    new Date(date).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  const formatCurrency = (amount: number) =>
    `Rp ${amount?.toLocaleString('id-ID')}`;

  const handleDownload = async () => {
    if (!ticketRef.current) return;
    setLoading(true);

    try {
      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import('html2canvas'),
        import('jspdf'),
      ]);

      const el = ticketRef.current;
      el.style.position = 'fixed';
      el.style.left = '-9999px';
      el.style.top = '0';
      el.style.visibility = 'visible';
      el.style.zIndex = '-1';

      await new Promise((r) => setTimeout(r, 400)); // give images time to load

      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        logging: false,
      });

      el.style.position = '';
      el.style.left = '';
      el.style.top = '';
      el.style.visibility = '';
      el.style.zIndex = '';

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a5',
      });

      const pdfW = pdf.internal.pageSize.getWidth();
      const pdfH = (canvas.height * pdfW) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfW, pdfH);
      pdf.save(`tiket-batu-journey-${booking.id}.pdf`);
    } catch (err) {
      console.error('PDF export error:', err);
      alert('Gagal export PDF. Pastikan package html2canvas dan jspdf sudah terinstall.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Download Button */}
      <button
        onClick={handleDownload}
        disabled={loading}
        className="w-full inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 disabled:opacity-60 text-white rounded-xl py-3.5 font-bold text-sm transition-all active:scale-95 shadow-lg shadow-gray-200"
      >
        {loading ? (
          <>
            <Loader2 size={15} className="animate-spin" />
            Membuat PDF...
          </>
        ) : (
          <>
            <Download size={15} />
            Download Tiket PDF
          </>
        )}
      </button>

      {/* Hidden Ticket Template rendered off-screen for html2canvas */}
      <div
        ref={ticketRef}
        style={{
          position: 'absolute',
          left: '-9999px',
          top: 0,
          visibility: 'hidden',
          width: '480px',
          fontFamily: "'Segoe UI', 'Plus Jakarta Sans', Arial, sans-serif",
          backgroundColor: '#ffffff',
        }}
        aria-hidden="true"
      >
        <TicketTemplate
          booking={booking}
          rawStatus={rawStatus}
          statusInfo={statusInfo}
          formatDate={formatDate}
          formatDateTime={formatDateTime}
          formatCurrency={formatCurrency}
        />
      </div>
    </>
  );
}

// ─── The actual visual ticket layout ────────────────────────────────────────

function TicketTemplate({
  booking,
  rawStatus,
  statusInfo,
  formatDate,
  formatDateTime,
  formatCurrency,
}: {
  booking: Booking;
  rawStatus: string;
  statusInfo: { label: string; color: string; bg: string };
  formatDate: (d: string | Date) => string;
  formatDateTime: (d: string | Date) => string;
  formatCurrency: (n: number) => string;
}) {
  const bookingAny = booking as any;
  const proofUrl = booking.paymentProof
    ? `${BACKEND_URL}/upload/${booking.paymentProof}`
    : null;

  return (
    <div
      style={{
        width: '480px',
        backgroundColor: '#fff',
        overflow: 'hidden',
        boxShadow: '0 4px 32px rgba(0,0,0,0.12)',
        borderRadius: '16px',
      }}
    >
      {/* ── Header gradient ── */}
      <div
        style={{
          background: 'linear-gradient(135deg, #FF5A7A 0%, #ff3462 60%, #c0184a 100%)',
          padding: '28px 28px 22px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative circles */}
        <div style={{
          position: 'absolute', top: -30, right: -30,
          width: 120, height: 120,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.08)',
        }} />
        <div style={{
          position: 'absolute', bottom: -20, right: 60,
          width: 70, height: 70,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.06)',
        }} />

        {/* Logo row — menggunakan inline style text agar selalu tampil */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18, position: 'relative' }}>
          {/* Logo icon - inline SVG sebagai text circle agar tidak gagal load */}
          <div style={{
            width: 42, height: 42,
            borderRadius: '12px',
            background: 'rgba(255,255,255,0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1.5px solid rgba(255,255,255,0.5)',
            flexShrink: 0,
          }}>
            <span style={{ color: '#fff', fontWeight: 900, fontSize: 18, letterSpacing: '-1px' }}>BJ</span>
          </div>
          <div>
            <div style={{ color: '#fff', fontWeight: 800, fontSize: 20, letterSpacing: '-0.5px', lineHeight: 1 }}>
              BatuJourney
            </div>
            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 10, marginTop: 3, letterSpacing: '1px', textTransform: 'uppercase' }}>
              Tiket Wisata Digital
            </div>
          </div>
          {/* Status badge top right */}
          <div style={{ marginLeft: 'auto' }}>
            <span style={{
              backgroundColor: 'rgba(255,255,255,0.2)',
              color: '#fff',
              borderRadius: 20,
              padding: '4px 12px',
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.5px',
              border: '1px solid rgba(255,255,255,0.35)',
              textTransform: 'uppercase',
            }}>
              {statusInfo.label}
            </span>
          </div>
        </div>

        {/* Wisata name */}
        <div style={{ position: 'relative' }}>
          <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: 10, fontWeight: 700, marginBottom: 5, letterSpacing: '1.5px', textTransform: 'uppercase' }}>
            Destinasi Wisata
          </div>
          <div style={{ color: '#fff', fontWeight: 800, fontSize: 22, lineHeight: 1.2 }}>
            {booking.wisata?.name || `Wisata #${booking.wisataId}`}
          </div>
          {booking.wisata?.location && (
            <div style={{ color: 'rgba(255,255,255,0.78)', fontSize: 12, marginTop: 6, display: 'flex', alignItems: 'center', gap: 4 }}>
              📍 {booking.wisata.location}
            </div>
          )}
        </div>
      </div>

      {/* ── Tear line ── */}
      <TearLine />

      {/* ── Body ── */}
      <div style={{ padding: '20px 28px' }}>

        {/* Booking ID + Date */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <div style={{ color: '#9ca3af', fontSize: 9, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 3 }}>
              No. Booking
            </div>
            <div style={{ color: '#111827', fontWeight: 800, fontSize: 18, letterSpacing: '-0.5px' }}>
              #{String(booking.id).padStart(6, '0')}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: '#9ca3af', fontSize: 9, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 3 }}>
              Dipesan
            </div>
            <div style={{ color: '#374151', fontWeight: 600, fontSize: 11 }}>
              {formatDateTime(booking.createdAt)}
            </div>
          </div>
        </div>

        {/* Grid info */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 18 }}>
          <InfoCell label="Tanggal Kunjungan" value={formatDate(booking.visitDate)} icon="📅" />
          <InfoCell label="Jumlah Tiket" value={`${booking.totalTicket} Tiket`} icon="🎟️" />
          <InfoCell label="Nama Pemesan" value={booking.customerName} icon="👤" />
          <InfoCell label="No. HP" value={booking.customerPhone} icon="📱" />
        </div>

        {/* Email */}
        <div style={{
          backgroundColor: '#f9fafb',
          borderRadius: 10,
          padding: '10px 14px',
          marginBottom: 14,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}>
          <span style={{ fontSize: 14 }}>✉️</span>
          <div>
            <div style={{ color: '#9ca3af', fontSize: 9, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 1 }}>Email</div>
            <div style={{ color: '#374151', fontSize: 12, fontWeight: 600 }}>{booking.customerEmail}</div>
          </div>
        </div>

        {/* Payment info */}
        <div style={{
          backgroundColor: '#f9fafb',
          borderRadius: 10,
          padding: '10px 14px',
          marginBottom: 14,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div>
            <div style={{ color: '#9ca3af', fontSize: 9, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 1 }}>Metode Pembayaran</div>
            <div style={{ color: '#374151', fontSize: 12, fontWeight: 600 }}>{bookingAny.paymentMethod || '-'}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: '#9ca3af', fontSize: 9, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 1 }}>Status Bayar</div>
            <span style={{
              backgroundColor: statusInfo.bg,
              color: statusInfo.color,
              borderRadius: 20,
              padding: '3px 10px',
              fontSize: 10,
              fontWeight: 700,
            }}>
              {statusInfo.label}
            </span>
          </div>
        </div>

        {/* ── Bukti Pembayaran ── */}
        {proofUrl && (
          <div style={{ marginBottom: 14 }}>
            <div style={{ color: '#9ca3af', fontSize: 9, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 8 }}>
              📎 Bukti Pembayaran
            </div>
            <div style={{
              border: '1px solid #e5e7eb',
              borderRadius: 10,
              overflow: 'hidden',
              backgroundColor: '#f9fafb',
              textAlign: 'center',
            }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={proofUrl}
                alt="Bukti Pembayaran"
                crossOrigin="anonymous"
                style={{
                  maxWidth: '100%',
                  maxHeight: '180px',
                  objectFit: 'contain',
                  display: 'block',
                  margin: '0 auto',
                }}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* ── Tear line before total ── */}
      <TearLine />

      {/* ── Total harga ── */}
      <div style={{ padding: '18px 28px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ color: '#9ca3af', fontSize: 9, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 4 }}>
              Total Pembayaran
            </div>
            <div style={{ color: '#FF5A7A', fontWeight: 800, fontSize: 24, letterSpacing: '-0.5px' }}>
              {formatCurrency(booking.totalPrice)}
            </div>
          </div>
          {/* Barcode-style decorative element */}
          <div style={{ display: 'flex', gap: 2, alignItems: 'flex-end' }}>
            {[6, 10, 8, 14, 5, 12, 9, 7, 13, 6, 10, 8].map((h, i) => (
              <div key={i} style={{
                width: 3,
                height: h,
                backgroundColor: i % 3 === 0 ? '#FF5A7A' : '#e5e7eb',
                borderRadius: 1,
              }} />
            ))}
          </div>
        </div>

        {/* Footer note */}
        <div style={{
          marginTop: 16,
          paddingTop: 14,
          borderTop: '1px dashed #e5e7eb',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div style={{ color: '#d1d5db', fontSize: 9, lineHeight: 1.7 }}>
            <div>Tunjukkan tiket ini kepada petugas</div>
            <div>di lokasi wisata saat check-in.</div>
            <div style={{ marginTop: 4, color: '#FF5A7A', fontWeight: 600 }}>batujourney.id</div>
          </div>
          <div style={{
            width: 44, height: 44,
            border: '2px solid #f3f4f6',
            borderRadius: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 22,
          }}>
            🏔️
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Tear line ────────────────────────────────────────────────────────────────

function TearLine() {
  return (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', margin: '0' }}>
      <div style={{ width: 20, height: 20, borderRadius: '0 10px 10px 0', backgroundColor: '#f3f4f6', flexShrink: 0 }} />
      <div style={{ flex: 1, height: 0, borderTop: '2px dashed #e5e7eb', margin: '0 4px' }} />
      <div style={{ width: 20, height: 20, borderRadius: '10px 0 0 10px', backgroundColor: '#f3f4f6', flexShrink: 0 }} />
    </div>
  );
}

// ── Info cell ─────────────────────────────────────────────────────────────────

function InfoCell({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div style={{ backgroundColor: '#f9fafb', borderRadius: 10, padding: '10px 12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
        <span style={{ fontSize: 11 }}>{icon}</span>
        <span style={{ color: '#9ca3af', fontSize: 9, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>
          {label}
        </span>
      </div>
      <div style={{ color: '#111827', fontWeight: 700, fontSize: 12, lineHeight: 1.3 }}>
        {value}
      </div>
    </div>
  );
}