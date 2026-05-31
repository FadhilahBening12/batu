'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getWisataById } from '@/lib/api';
import { formatRupiah } from '@/lib/utils';
import LoadingSpinner from '@/components/LoadingSpinner';
import Link from 'next/link';

export default function WisataDetailPage() {
  const { id } = useParams();
  const [wisata, setWisata] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getWisataById(Number(id))
      .then(setWisata)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!wisata) return <div className="text-center py-20">Wisata tidak ditemukan</div>;

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <img src={wisata.image} alt={wisata.name} className="w-full h-96 object-cover rounded-xl shadow" />
      <h1 className="text-3xl font-bold mt-6">{wisata.name}</h1>
      <p className="text-gray-500 mt-1">{wisata.location}</p>
      <div className="flex justify-between items-center mt-4">
        <span className="text-2xl text-primary font-bold">{formatRupiah(wisata.price)}</span>
        <Link href={`/wisata/${wisata.id}/booking`} className="btn-primary">Pesan Tiket</Link>
      </div>
      <div className="mt-6">
        <h2 className="text-xl font-semibold">Deskripsi</h2>
        <p className="text-gray-700 mt-2">{wisata.description}</p>
      </div>
    </div>
  );
}