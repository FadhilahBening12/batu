'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { wisataService } from '@/services/wisataService';
import { Wisata } from '@/types';
import { Star, MapPin, Calendar, Users, ArrowLeft, Info } from 'lucide-react';
import { getImageUrl } from '@/lib/utils';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

const SkeletonDetail = () => (
  <div className="animate-pulse">
    <div className="h-80 bg-gray-200 rounded-2xl mb-6" />
    <div className="h-8 bg-gray-200 rounded w-1/2 mb-3" />
    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
    <div className="h-4 bg-gray-200 rounded w-2/3" />
  </div>
);

export default function WisataDetailPage() {
  const params = useParams();
  const router = useRouter();
  const wisataId = Number(params.id);
  const [wisata, setWisata] = useState<Wisata | null>(null);
  const [loading, setLoading] = useState(true);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!wisataId) return;
    fetchWisata();
  }, [wisataId]);

  const fetchWisata = async () => {
    try {
      setLoading(true);
      const data = await wisataService.getWisataById(wisataId);
      setWisata(data);
    } catch (err) {
      console.error('Gagal memuat detail wisata', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`${jakarta.className} min-h-screen bg-white`}>
      {/* Back Button */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Link
          href="/wisata"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#FF5A7A] transition-colors"
        >
          <ArrowLeft size={16} />
          Kembali ke Destinasi
        </Link>
      </div>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <SkeletonDetail />
        ) : !wisata ? (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">😕</p>
            <p className="text-gray-500 text-lg mb-4">Wisata tidak ditemukan</p>
            <Link href="/wisata">
              <button className="bg-[#FF5A7A] text-white rounded-full px-6 py-2 text-sm font-semibold hover:bg-[#ff3d64] transition">
                Lihat Semua Wisata
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Kiri – Detail */}
            <div className="lg:col-span-2 space-y-6">
              {/* Gambar */}
              <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden bg-gray-100">
                {getImageUrl(wisata.image) && !imgError ? (
                  <Image
                    src={getImageUrl(wisata.image)!}
                    alt={wisata.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 66vw"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-pink-50">
                    <span className="text-[#FF5A7A] font-bold text-xl">BatuJourney</span>
                  </div>
                )}
                {wisata.category && (
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-xs font-semibold text-gray-700 rounded-full px-3 py-1">
                    {wisata.category}
                  </span>
                )}
              </div>

              {/* Judul & Rating */}
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h1 className="text-3xl font-extrabold text-gray-900">{wisata.name}</h1>
                  <div className="flex items-center gap-1 bg-yellow-50 rounded-full px-3 py-1 flex-shrink-0">
                    <Star size={15} className="fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-bold text-gray-800">{wisata.rating || 4.8}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <MapPin size={15} className="text-[#FF5A7A]" />
                  <span>{wisata.location}</span>
                </div>
              </div>

              {/* Deskripsi */}
              <div>
                <h2 className="text-lg font-bold text-gray-900 mb-2">Deskripsi</h2>
                <p className="text-gray-500 text-sm leading-relaxed">{wisata.description}</p>
              </div>

              {/* Info Penting */}
              <div className="bg-blue-50 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Info size={16} className="text-blue-500" />
                  <h3 className="font-bold text-blue-800 text-sm">Informasi Penting</h3>
                </div>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Tiket berlaku 1 hari kunjungan</li>
                  <li>• Pembayaran via transfer bank / e-wallet</li>
                  <li>• Tunjukkan bukti pembayaran di pintu masuk</li>
                  <li>• Tiket tidak dapat dikembalikan (non-refundable)</li>
                </ul>
              </div>
            </div>

            {/* Kanan – Booking Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-white rounded-2xl border border-gray-100 shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-[#FF5A7A] to-[#ff8fa3] p-6 text-white">
                  <p className="text-sm font-medium opacity-90 mb-1">Harga Per Tiket</p>
                  <p className="text-4xl font-extrabold">
                    Rp {wisata.price.toLocaleString('id-ID')}
                  </p>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <MapPin size={16} className="text-[#FF5A7A] flex-shrink-0" />
                    <span>{wisata.location}</span>
                  </div>
                  {wisata.category && (
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <Users size={16} className="text-[#FF5A7A] flex-shrink-0" />
                      <span>Kategori: {wisata.category}</span>
                    </div>
                  )}

                  <div className="border-t border-gray-100 pt-4">
                    <Link href={`/booking?wisataId=${wisata.id}`}>
                      <button
                        id={`book-wisata-${wisata.id}`}
                        className="w-full bg-[#FF5A7A] hover:bg-[#ff3d64] active:scale-95 text-white rounded-xl py-3.5 font-bold text-sm transition-all shadow-lg shadow-pink-100 flex items-center justify-center gap-2"
                      >
                        <Calendar size={16} />
                        Pesan Sekarang
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
