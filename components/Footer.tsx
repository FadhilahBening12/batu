import Link from 'next/link';
import { MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <h3 className="text-xl font-bold mb-4">BatuJourney</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Booking wisata terbaik di Kota Batu. Nikmati liburan tak terlupakan bersama keluarga.
            </p>
            <div className="flex gap-3 mt-4">
              {['📱', '🐦', '📷', '▶️'].map((social, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-full bg-gray-800 hover:bg-[#FF5A7A] flex items-center justify-center text-sm transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Navigasi</h4>
            <ul className="space-y-2 text-sm">
              {['Home', 'Wisata', 'Promo', 'Blog'].map((item) => (
                <li key={item}>
                  <Link href="/" className="text-gray-400 hover:text-[#FF5A7A] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Destinasi Populer</h4>
            <ul className="space-y-2 text-sm">
              {['Jatim Park 1', 'Museum Angkut', 'Coban Rondo', 'Selecta'].map((item) => (
                <li key={item}>
                  <Link href="/wisata" className="text-gray-400 hover:text-[#FF5A7A] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Hubungi Kami</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-gray-400">
                <MapPin size={14} className="text-[#FF5A7A]" />
                <span>Jl. Raya Selecta No.1, Kota Batu</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <span>📞</span>
                <span>+62 812 3456 7890</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <span>✉️</span>
                <span>info@batujourney.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 text-center text-gray-500 text-xs">
          <p>© {new Date().getFullYear()} BatuJourney. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}