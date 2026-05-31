'use client';

import Link from 'next/link';
import { Wisata } from '@/types';
import { formatRupiah, getImageUrl } from '@/lib/utils';

export default function DestinasiCard({ wisata }: { wisata: Wisata }) {
  const imgSrc = getImageUrl(wisata.image);
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
      {imgSrc ? (
        <img src={imgSrc} alt={wisata.name} className="w-full h-48 object-cover" />
      ) : (
        <div className="w-full h-48 bg-pink-50 flex items-center justify-center">
          <span className="text-pink-400 font-semibold text-sm">BatuJourney</span>
        </div>
      )}
      <div className="p-4">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold">{wisata.name}</h3>
          {wisata.rating && <span className="text-yellow-500">⭐ {wisata.rating}</span>}
        </div>
        <p className="text-gray-500 text-sm">{wisata.location}</p>
        <p className="text-primary font-bold mt-2">{formatRupiah(wisata.price)}</p>
        <Link
          href={`/wisata/${wisata.id}/booking`}
          className="mt-3 inline-block w-full text-center bg-primary text-white py-2 rounded-lg hover:bg-green-700"
        >
          Pesan Sekarang
        </Link>
      </div>
    </div>
  );
}