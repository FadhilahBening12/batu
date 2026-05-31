'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { Star, MapPin, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { wisataService } from '@/services/wisataService';
import { Wisata } from '@/types';
import Image from 'next/image';
import { getImageUrl } from '@/lib/utils';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

// Skeleton Card (mengikuti style card landing)
const SkeletonCard = () => (
  <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm animate-pulse">
    <div className="h-52 bg-gray-200" />
    <div className="p-4">
      <div className="h-5 bg-gray-200 rounded w-3/4 mb-2" />
      <div className="h-4 bg-gray-200 rounded w-full mb-1" />
      <div className="h-4 bg-gray-200 rounded w-2/3 mb-4" />
      <div className="flex justify-between items-center">
        <div className="h-6 bg-gray-200 rounded w-20" />
        <div className="h-8 bg-gray-200 rounded-full w-20" />
      </div>
    </div>
  </div>
);

// Error component
const LoadingError = ({ message }: { message: string }) => (
  <div className="text-center py-12">
    <p className="text-gray-500 text-lg mb-4">{message}</p>
    <button
      onClick={() => window.location.reload()}
      className="bg-[#FF5A7A] text-white rounded-full px-6 py-2 text-sm font-semibold hover:bg-[#ff3d64] transition"
    >
      Coba Lagi
    </button>
  </div>
);

export default function WisataPage() {
  const [wisataList, setWisataList] = useState<Wisata[]>([]);
  const [filteredWisata, setFilteredWisata] = useState<Wisata[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    fetchWisata();
  }, []);

  useEffect(() => {
    filterWisata();
  }, [search, page, wisataList]);

  const fetchWisata = async () => {
    try {
      setLoading(true);
      const data = await wisataService.getAllWisata();
      setWisataList(data);
      setFilteredWisata(data);
      setError(null);
    } catch (err) {
      setError('Gagal memuat data wisata');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filterWisata = () => {
    const filtered = wisataList.filter((wisata) =>
      wisata.name.toLowerCase().includes(search.toLowerCase()) ||
      wisata.location.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredWisata(filtered);
    setPage(1);
  };

  const paginatedWisata = filteredWisata.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const totalPages = Math.ceil(filteredWisata.length / itemsPerPage);

  return (
    <div className={`${jakarta.className} min-h-screen bg-white`}>
      {/* Header - konsisten dengan style landing (gradien orange-pink atau solid pink) */}
      <section className="bg-[#FF5A7A] text-white py-16 -mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3">Destinasi Wisata</h1>
          <p className="text-white/90 text-base md:text-lg max-w-2xl">
            Jelajahi semua destinasi wisata menarik di Kota Batu, dari taman hiburan hingga air terjun eksotis.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search Bar - konsisten dengan search card landing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Cari destinasi atau lokasi..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF5A7A] focus:ring-2 focus:ring-[#FF5A7A]/20 outline-none transition-all text-gray-800 placeholder:text-gray-400"
            />
          </div>
        </motion.div>

        {/* Error State */}
        {error && <LoadingError message={error} />}

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(12).fill(0).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* Wisata Grid */}
        {!loading && !error && paginatedWisata.length > 0 && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {paginatedWisata.map((wisata) => (
                <Link key={wisata.id} href={`/wisata/${wisata.id}`}>
                  <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                    {/* Image container - konsisten dengan card landing */}
                    <div className="relative h-52 overflow-hidden bg-gray-100">
                      {getImageUrl(wisata.image) ? (
                        <Image
                          src={getImageUrl(wisata.image)!}
                          alt={wisata.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 400px"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-pink-50">
                          <span className="text-[#FF5A7A] font-semibold">BatuJourney</span>
                        </div>
                      )}
                    </div>

                    <div className="p-4 flex-1 flex flex-col">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="text-lg font-bold text-gray-900 line-clamp-1">
                          {wisata.name}
                        </h3>
                        <div className="flex items-center gap-1 bg-yellow-50 rounded-full px-2 py-0.5">
                          <Star size={14} className="fill-yellow-400 text-yellow-400" />
                          <span className="text-xs font-semibold text-gray-800">
                            {wisata.rating || 4.8}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 text-gray-400 text-sm mb-2">
                        <MapPin size={14} />
                        <span className="line-clamp-1">{wisata.location}</span>
                      </div>

                      <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                        {wisata.description}
                      </p>

                      <div className="flex items-center justify-between mt-auto pt-2">
                        <div>
                          <p className="text-xs text-gray-400">Mulai dari</p>
                          <p className="text-xl font-extrabold text-[#FF5A7A]">
                            Rp {(wisata.price / 1000).toFixed(0)}K
                          </p>
                        </div>
                        <button className="bg-[#FF5A7A] hover:bg-[#ff3d64] text-white rounded-full px-5 py-2 text-sm font-semibold transition-colors">
                          Lihat Detail
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </motion.div>

            {/* Pagination - konsisten dengan button landing */}
            <div className="flex justify-center items-center gap-2 mt-12 flex-wrap">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  page === 1
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-white border border-gray-200 text-gray-700 hover:border-[#FF5A7A] hover:text-[#FF5A7A]'
                }`}
              >
                <ChevronLeft size={16} />
                Sebelumnya
              </button>

              <div className="flex gap-1">
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                  let pageNumber: number;
                  if (totalPages <= 5) {
                    pageNumber = i + 1;
                  } else if (page <= 3) {
                    pageNumber = i + 1;
                  } else if (page >= totalPages - 2) {
                    pageNumber = totalPages - 4 + i;
                  } else {
                    pageNumber = page - 2 + i;
                  }
                  return (
                    <button
                      key={pageNumber}
                      onClick={() => setPage(pageNumber)}
                      className={`w-10 h-10 rounded-full text-sm font-semibold transition-all ${
                        page === pageNumber
                          ? 'bg-[#FF5A7A] text-white shadow-md'
                          : 'bg-white border border-gray-200 text-gray-700 hover:border-[#FF5A7A] hover:text-[#FF5A7A]'
                      }`}
                    >
                      {pageNumber}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setPage(page + 1)}
                disabled={page === totalPages}
                className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  page === totalPages
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-white border border-gray-200 text-gray-700 hover:border-[#FF5A7A] hover:text-[#FF5A7A]'
                }`}
              >
                Selanjutnya
                <ChevronRight size={16} />
              </button>
            </div>
          </>
        )}

        {/* Empty State */}
        {!loading && !error && paginatedWisata.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-500 text-lg mb-4">Tidak ada wisata yang cocok dengan pencarian Anda</p>
            <button
              onClick={() => setSearch('')}
              className="bg-[#FF5A7A] text-white rounded-full px-6 py-2 text-sm font-semibold hover:bg-[#ff3d64] transition"
            >
              Reset Pencarian
            </button>
          </div>
        )}
      </section>
    </div>
  );
}