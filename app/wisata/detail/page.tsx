'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Button from '@/components/Button';
import Card from '@/components/Card';
import { wisataService } from '@/services/wisataService';
import { Wisata } from '@/types';
import { Star, MapPin, Users, Calendar } from 'lucide-react';
import Loader from '@/components/Loader';

export default function WisataDetailPage() {
  const params = useParams();
  const wisataId = params.id as string;
  const [wisata, setWisata] = useState<Wisata | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWisata();
  }, [wisataId]);

  const fetchWisata = async () => {
    try {
      setLoading(true);
      const data = await wisataService.getWisataById(parseInt(wisataId));
      setWisata(data);
    } catch (error) {
      console.error('Failed to fetch wisata detail', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;
  if (!wisata) return <div className="text-center py-12">Wisata tidak ditemukan</div>;

  return (
    <div className="min-h-screen bg-neutral-gray">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Link href="/wisata" className="text-primary-medium hover:underline">
          ← Kembali ke Destinasi
        </Link>
      </div>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Image & Details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <Card className="overflow-hidden">
              <div className="relative h-96 bg-gradient-to-br from-primary-light to-primary-medium rounded-lg overflow-hidden mb-6">
                {wisata.image ? (
                  <img
                    src={wisata.image}
                    alt={wisata.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary-light">
                    <span className="text-white font-poppins font-bold text-xl">Foto</span>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div>
                  <h1 className="text-4xl font-poppins font-bold text-neutral-text mb-4">
                    {wisata.name}
                  </h1>

                  <div className="flex flex-wrap gap-4 mb-4">
                    <div className="flex items-center space-x-2">
                      <Star size={20} className="text-accent fill-accent" />
                      <span className="font-semibold">{wisata.rating || 4.5} / 5</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin size={20} className="text-primary-medium" />
                      <span>{wisata.location}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-poppins font-bold mb-3">Deskripsi</h2>
                  <p className="text-neutral-text leading-relaxed">
                    {wisata.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 p-4 bg-primary-light/10 rounded-lg">
                  <div>
                    <p className="text-sm text-neutral-border">Harga Tiket</p>
                    <p className="text-2xl font-bold text-accent">
                      Rp {(wisata.price / 1000).toFixed(0)}K
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-border">Kategori</p>
                    <p className="text-lg font-semibold">{wisata.category || 'Wisata'}</p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Right - Booking Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="sticky top-24">
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-neutral-border mb-2">Harga Per Tiket</p>
                  <p className="text-3xl font-bold text-accent">
                    Rp {(wisata.price / 1000).toFixed(0)}K
                  </p>
                </div>

                <div className="bg-primary-light/10 p-4 rounded-lg">
                  <p className="text-sm text-neutral-border mb-2">Lokasi</p>
                  <p className="font-semibold flex items-center space-x-2">
                    <MapPin size={18} />
                    <span>{wisata.location}</span>
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="font-semibold text-neutral-text">Informasi Penting:</p>
                  <ul className="text-sm text-neutral-border space-y-1">
                    <li>• Tiket berlaku 1 hari</li>
                    <li>• Pembayaran online</li>
                    <li>• Bukti pembayaran digital</li>
                    <li>• Tidak bisa refund</li>
                  </ul>
                </div>

                <Link href={`/booking?wisataId=${wisata.id}`}>
                  <Button fullWidth size="lg">
                    <Calendar size={18} className="mr-2" />
                    Pesan Sekarang
                  </Button>
                </Link>

                <button className="w-full py-2 border-2 border-primary-medium text-primary-medium rounded-lg hover:bg-primary-light/10 transition">
                  Tambah ke Favorit ♥
                </button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
