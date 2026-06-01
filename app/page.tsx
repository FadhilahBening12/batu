'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { Star, Search, ChevronLeft, ChevronRight, MapPin, Calendar, Users, Globe, PersonStanding, BookCheck, ArrowRight, X, Minus, Plus, ChevronDown } from 'lucide-react';
import { getAllWisata } from '@/lib/api';
import { Wisata } from '@/types';
import { getImageUrl } from '@/lib/utils';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

// ── Tipe untuk item destinasi dari API ─────────────────────────────
type WisataItem = Wisata & { icon?: string };

// ── Data destinasi ────────────────────────────────────────────────
const wisataBatu = [
  {
    id: 1,
    name: 'Jatim Park 1',
    category: 'Taman Hiburan',
    icon: '🎡',
    image: '/destinasi/jatimpark1.jpg',
    price: '115.000',
    rating: '4.8',
    description: 'Wisata edukasi dan rekreasi keluarga terbaik di Kota Batu.',
  },
  {
    id: 2,
    name: 'Jatim Park 2',
    category: 'Taman Hiburan',
    icon: '🦁',
    image: '/destinasi/jatimpark2.jpg',
    price: '120.000',
    rating: '4.7',
    description: 'Taman dengan koleksi satwa dan wahana seru untuk semua usia.',
  },
  {
    id: 3,
    name: 'Jatim Park 3',
    category: 'Taman Hiburan',
    icon: '🌊',
    image: '/destinasi/jatimpark3.jpg',
    price: '130.000',
    rating: '4.7',
    description: 'Taman hiburan dengan konsep laut dan pantai yang menakjubkan.',
  },
  {
    id: 4,
    name: 'Museum Angkut',
    category: 'Museum',
    icon: '🚗',
    image: '/destinasi/museumangkut.jpg',
    price: '120.000',
    rating: '4.9',
    description: 'Museum transportasi terbesar dan paling instagramable.',
  },
  {
    id: 5,
    name: 'Eco Green Park',
    category: 'Taman Alam',
    icon: '🦜',
    image: '/destinasi/ecogreen.jpg',
    price: '75.000',
    rating: '4.8',
    description: 'Wisata edukasi lingkungan dengan berbagai atraksi menarik.',
  },
  {
    id: 6,
    name: 'Batu Love Garden',
    category: 'Taman Bunga',
    icon: '🌸',
    image: '/destinasi/baloga.jpg',
    price: '80.000',
    rating: '4.7',
    description: 'Taman bunga dan tanaman hias terbesar di Batu.',
  },
  {
    id: 7,
    name: 'Coban Rondo',
    category: 'Air Terjun',
    icon: '💧',
    image: '/destinasi/cobanrondo.jpg',
    price: '35.000',
    rating: '4.8',
    description: 'Air terjun legendaris dengan udara sejuk pegunungan.',
  },
  {
    id: 8,
    name: 'Paralayang Batu',
    category: 'Olahraga Udara',
    icon: '🪂',
    image: '/destinasi/paralayang.jpg',
    price: '50.000',
    rating: '4.9',
    description: 'Nikmati panorama Kota Batu dari ketinggian.',
  },
  {
    id: 9,
    name: 'Selecta',
    category: 'Taman Rekreasi',
    icon: '🌺',
    image: '/destinasi/selecta.jpg',
    price: '40.000',
    rating: '4.7',
    description: 'Taman rekreasi keluarga dengan kolam renang dan bunga.',
  },
  {
    id: 10,
    name: 'Batu Night Spectacular',
    category: 'Wisata Malam',
    icon: '🌙',
    image: '/destinasi/bns.jpg',
    price: '45.000',
    rating: '4.6',
    description: 'Wisata malam penuh lampion dan wahana seru.',
  },
  {
    id: 11,
    name: 'Santerra De Laponte',
    category: 'Wisata Foto',
    icon: '📸',
    image: '/destinasi/santerra.jpg',
    price: '35.000',
    rating: '4.8',
    description: 'Spot foto ala Eropa dan Korea yang sangat populer.',
  },
  {
    id: 12,
    name: 'Predator Fun Park',
    category: 'Taman Hiburan',
    icon: '🦖',
    image: '/destinasi/predator.jpg',
    price: '60.000',
    rating: '4.6',
    description: 'Taman hiburan seru dengan replika dinosaurus dan wahana anak.',
  },
  {
    id: 13,
    name: 'Coban Talun',
    category: 'Air Terjun',
    icon: '🏞️',
    image: '/destinasi/cobantalun.jpg',
    price: '20.000',
    rating: '4.7',
    description: 'Air terjun alami dengan suasana hutan tropis yang menyejukkan.',
  },
  {
    id: 14,
    name: 'Gunung Panderman',
    category: 'Pendakian',
    icon: '⛰️',
    image: '/destinasi/panderman.jpg',
    price: '15.000',
    rating: '4.8',
    description: 'Jalur pendakian favorit dengan pemandangan Kota Batu yang spektakuler.',
  },
  {
    id: 15,
    name: 'Alun-Alun Kota Batu',
    category: 'Ruang Publik',
    icon: '🎠',
    image: '/destinasi/alunalun.jpg',
    price: '10.000',
    rating: '4.5',
    description: 'Pusat kota Batu dengan wahana bianglala dan suasana ramai yang menyenangkan.',
  },
];

// destinations diisi dari API saat runtime
const destinations: WisataItem[] = [];

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-pink-50/30 transition-colors"
      >
        <span className="font-semibold text-gray-900">{question}</span>
        <ChevronDown
          size={18}
          className={`text-[#FF5A7A] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`px-5 pb-5 text-gray-500 text-sm transition-all duration-300 ${
          isOpen ? 'block' : 'hidden'
        }`}
      >
        {answer}
      </div>
    </div>
  );
};

export default function Home() {
  // ── API wisata state ──────────────────────────────────────────────────────
  const [apiWisata, setApiWisata] = useState<WisataItem[]>([]);
  const [wisataLoading, setWisataLoading] = useState(true);

  useEffect(() => {
    getAllWisata()
      .then((data: Wisata[]) => {
        setApiWisata(Array.isArray(data) ? data : []);
      })
      .catch(() => setApiWisata([]))
      .finally(() => setWisataLoading(false));
  }, []);

  // Carousel pakai 9 item dari API; search dropdown pakai semua
  const carouselItems = apiWisata.slice(0, 9);

  // ── Search card state ──────────────────────────────────────────────────────
  const [destinasiQuery, setDestinasiQuery]       = useState('');
  const [selectedDestinasi, setSelectedDestinasi] = useState<WisataItem | null>(null);
  const [showDestinasiDropdown, setShowDestinasiDropdown] = useState(false);
  const [visitDate, setVisitDate]                 = useState('');
  const [ticketCount, setTicketCount]             = useState(1);
  const [showTicketPopover, setShowTicketPopover] = useState(false);

  // ── Location state ────────────────────────────────────────────────────────
  const [userLocation, setUserLocation]     = useState('Batu, Jawa Timur');
  const [showMapModal, setShowMapModal]     = useState(false);
  const [mapCenter, setMapCenter]           = useState({ lat: -7.8806, lng: 112.5270 });
  const [pinCoords, setPinCoords]           = useState<{ lat: number; lng: number } | null>(null);
  const [pinAddress, setPinAddress]         = useState('');
  const [isGeocoding, setIsGeocoding]       = useState(false);
  const [isLocating, setIsLocating]         = useState(false);
  const mapRef = useRef<HTMLIFrameElement>(null);

  // ── Search result state ───────────────────────────────────────────────────
  const [searchResult, setSearchResult] = useState<WisataItem | null>(null);
  const [hasSearched, setHasSearched]   = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const destinasiRef  = useRef<HTMLDivElement>(null);
  const ticketRef     = useRef<HTMLDivElement>(null);
  const dateInputRef  = useRef<HTMLInputElement>(null);

  // ── Drag‑to‑scroll & pagination untuk carousel ────────────────────────────
  const carouselRef   = useRef<HTMLDivElement>(null);
  const dragState     = useRef({ isDragging: false, startX: 0, scrollLeft: 0, moved: false });
  const [activeCard, setActiveCard] = useState(0);
  const CARD_WIDTH = 320;

  const scrollToGroup = (groupIndex: number) => {
    if (!carouselRef.current) return;
    const clamped = Math.max(0, Math.min(groupIndex, 2));
    carouselRef.current.scrollTo({ left: clamped * CARD_WIDTH * 3, behavior: 'smooth' });
    setActiveCard(clamped);
  };

  const scrollPrev = () => scrollToGroup(activeCard - 1);
  const scrollNext = () => scrollToGroup(activeCard + 1);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    const onScroll = () => {
      const total = el.scrollWidth - el.clientWidth;
      if (total <= 0) return;
      const ratio = el.scrollLeft / total;
      setActiveCard(ratio < 0.34 ? 0 : ratio < 0.67 ? 1 : 2);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    dragState.current = { isDragging: true, startX: e.pageX, scrollLeft: carouselRef.current?.scrollLeft ?? 0, moved: false };
    if (carouselRef.current) carouselRef.current.style.cursor = 'grabbing';
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!dragState.current.isDragging || !carouselRef.current) return;
    const dx = e.pageX - dragState.current.startX;
    if (Math.abs(dx) > 5) dragState.current.moved = true;
    carouselRef.current.scrollLeft = dragState.current.scrollLeft - dx;
  };
  const onMouseUp = () => {
    dragState.current.isDragging = false;
    if (carouselRef.current) carouselRef.current.style.cursor = 'grab';
  };
  const onMouseLeave = () => {
    dragState.current.isDragging = false;
    if (carouselRef.current) carouselRef.current.style.cursor = 'grab';
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (destinasiRef.current && !destinasiRef.current.contains(e.target as Node)) {
        setShowDestinasiDropdown(false);
      }
      if (ticketRef.current && !ticketRef.current.contains(e.target as Node)) {
        setShowTicketPopover(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const filteredWisata = apiWisata.filter((w) =>
    w.name.toLowerCase().includes(destinasiQuery.toLowerCase()) ||
    (w.location || '').toLowerCase().includes(destinasiQuery.toLowerCase()) ||
    (w.category || '').toLowerCase().includes(destinasiQuery.toLowerCase())
  );

  const handleSelectDestinasi = (item: WisataItem) => {
    setSelectedDestinasi(item);
    setDestinasiQuery(item.name);
    setShowDestinasiDropdown(false);
  };

  const formattedDate = visitDate
    ? new Date(visitDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
    : '';

  const handleSearch = () => {
    if (!selectedDestinasi || !visitDate) return;
    setSearchResult(selectedDestinasi);
    setHasSearched(true);
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  // ── Location helpers ──────────────────────────────────────────────────────
  const reverseGeocode = async (lat: number, lng: number) => {
    setIsGeocoding(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=id`,
        { headers: { 'Accept-Language': 'id' } }
      );
      const data = await res.json();
      const addr = data.address;
      const parts = [
        addr.village || addr.suburb || addr.neighbourhood,
        addr.city_district || addr.town || addr.municipality,
        addr.city || addr.county,
      ].filter(Boolean);
      const label = parts.slice(0, 2).join(', ') || data.display_name.split(',').slice(0, 2).join(',');
      setPinAddress(label);
    } catch {
      setPinAddress(`${lat.toFixed(5)}, ${lng.toFixed(5)}`);
    } finally {
      setIsGeocoding(false);
    }
  };

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const w = rect.width;
    const h = rect.height;
    const ZOOM = 13;
    const metersPerPx = (156543.03392 * Math.cos((mapCenter.lat * Math.PI) / 180)) / Math.pow(2, ZOOM);
    const dLng = ((x - w / 2) * metersPerPx) / (111320 * Math.cos((mapCenter.lat * Math.PI) / 180));
    const dLat = -((y - h / 2) * metersPerPx) / 111320;
    const newLat = mapCenter.lat + dLat;
    const newLng = mapCenter.lng + dLng;
    setPinCoords({ lat: newLat, lng: newLng });
    reverseGeocode(newLat, newLng);
  };

  const handleDetectLocation = () => {
    if (!navigator.geolocation) return;
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        setMapCenter({ lat, lng });
        setPinCoords({ lat, lng });
        reverseGeocode(lat, lng);
        setIsLocating(false);
      },
      () => setIsLocating(false),
      { timeout: 8000 }
    );
  };

  const handleConfirmLocation = () => {
    if (pinAddress) {
      setUserLocation(pinAddress);
    }
    setShowMapModal(false);
    setPinCoords(null);
    setPinAddress('');
  };

  return (
    <div className={`${jakarta.className} bg-white`}>

      {/* ─────────────────────────────────────────
          HERO SECTION
      ───────────────────────────────────────── */}
      <div className="relative -mt-20">
        <section
          className="relative h-[480px] md:h-[600px]"
          style={{
            backgroundImage: "url('/hero.svg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/35" />
          <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center pb-16">
            <h1 className="text-white font-extrabold text-4xl md:text-6xl leading-tight drop-shadow-lg">
              Explore The World Around You
            </h1>
            <p className="mt-4 text-white/90 text-base md:text-lg max-w-xl mx-auto">
              Take a break from the stress of everyday life, plan trips and explore
              your favorite destinations
            </p>
          </div>
        </section>

        {/* Search Card */}
        <div className="absolute bottom-0 translate-y-1/2 left-1/2 -translate-x-1/2 w-full max-w-5xl px-4 z-20">
          <div className="bg-white rounded-2xl shadow-2xl p-6">
            <div
              className="flex items-center justify-between mb-4 cursor-pointer group"
              onClick={() => setShowMapModal(true)}
            >
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide">Your location</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <MapPin size={16} className="text-[#FF5A7A]" />
                  <p className="text-lg font-bold text-gray-900 group-hover:text-[#FF5A7A] transition-colors">
                    {userLocation}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-[#FF5A7A] font-medium bg-pink-50 hover:bg-pink-100 transition rounded-xl px-3 py-2">
                <MapPin size={14} />
                Ubah Lokasi
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                {/* Destinasi Dropdown */}
                <div className="relative" ref={destinasiRef}>
                  <div
                    className={`border rounded-xl px-4 py-3 cursor-pointer transition ${
                      showDestinasiDropdown ? 'border-[#FF5A7A] ring-2 ring-[#FF5A7A]/20' : 'border-gray-200 hover:border-[#FF5A7A]'
                    }`}
                    onClick={() => {
                      setShowDestinasiDropdown((v) => !v);
                      setShowTicketPopover(false);
                    }}
                  >
                    <p className="text-xs text-gray-400 mb-1">Destinasi</p>
                    <div className="flex items-center gap-2 text-gray-800">
                      <MapPin size={16} className="text-[#FF5A7A] flex-shrink-0" />
                      {selectedDestinasi ? (
                        <span className="font-medium text-sm truncate">{selectedDestinasi.name}</span>
                      ) : (
                        <span className="text-gray-400 text-sm">Pilih wisata...</span>
                      )}
                    </div>
                  </div>
                  {showDestinasiDropdown && (
                    <div className="absolute top-full mt-2 left-0 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
                      <div className="px-4 pt-4 pb-3 border-b border-gray-100">
                        <h3 className="font-bold text-gray-900 text-base mb-3">Pilih Destinasi Wisata</h3>
                        <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5">
                          <Search size={15} className="text-gray-400 flex-shrink-0" />
                          <input
                            type="text"
                            placeholder="Cari nama tempat wisata..."
                            value={destinasiQuery}
                            onChange={(e) => setDestinasiQuery(e.target.value)}
                            className="flex-1 bg-transparent text-sm outline-none text-gray-800 placeholder-gray-400"
                            autoFocus
                          />
                          {destinasiQuery && (
                            <button onClick={() => setDestinasiQuery('')}>
                              <X size={14} className="text-gray-400 hover:text-gray-600" />
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="max-h-64 overflow-y-auto py-2">
                        {filteredWisata.length === 0 ? (
                          <p className="text-center text-sm text-gray-400 py-6">Wisata tidak ditemukan</p>
                        ) : (
                          <>
                            <p className="text-xs text-gray-400 px-4 py-1.5 font-medium uppercase tracking-wide">
                              Wisata di Kota Batu
                            </p>
                            {wisataLoading ? (
                              <p className="text-center text-sm text-gray-400 py-4">Memuat...</p>
                            ) : filteredWisata.map((item) => (
                              <button
                                key={item.id}
                                onClick={() => handleSelectDestinasi(item)}
                                className={`w-full flex items-center gap-3 px-4 py-2.5 hover:bg-pink-50 transition text-left ${
                                  selectedDestinasi?.id === item.id ? 'bg-pink-50' : ''
                                }`}
                              >
                                <div className="w-8 h-8 rounded-lg bg-pink-50 flex items-center justify-center flex-shrink-0 overflow-hidden">
                                  {getImageUrl(item.image) ? (
                                    <img src={getImageUrl(item.image)!} alt={item.name} className="w-full h-full object-cover" />
                                  ) : (
                                    <span className="text-[#FF5A7A] text-xs font-bold">BJ</span>
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-semibold text-gray-900 truncate">{item.name}</p>
                                  <p className="text-xs text-gray-400">{item.category || item.location}</p>
                                </div>
                                {selectedDestinasi?.id === item.id && (
                                  <span className="w-2 h-2 rounded-full bg-[#FF5A7A] flex-shrink-0" />
                                )}
                              </button>
                            ))}
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Tanggal Kunjungan */}
                <div className="relative">
                  <div
                    className={`border rounded-xl px-4 py-3 cursor-pointer transition ${
                      visitDate ? 'border-[#FF5A7A]' : 'border-gray-200 hover:border-[#FF5A7A]'
                    }`}
                    onClick={() => dateInputRef.current?.showPicker()}
                  >
                    <p className="text-xs text-gray-400 mb-1">Tanggal Kunjungan</p>
                    <div className="flex items-center gap-2 text-gray-800">
                      <Calendar size={16} className="text-[#FF5A7A] flex-shrink-0" />
                      {visitDate ? (
                        <span className="font-medium text-sm">{formattedDate}</span>
                      ) : (
                        <span className="text-gray-400 text-sm">Pilih tanggal...</span>
                      )}
                    </div>
                  </div>
                  <input
                    ref={dateInputRef}
                    type="date"
                    value={visitDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="absolute bottom-0 left-0 w-0 h-0 opacity-0 pointer-events-none"
                  />
                </div>

                {/* Jumlah Tiket */}
                <div className="relative" ref={ticketRef}>
                  <div
                    className={`border rounded-xl px-4 py-3 cursor-pointer transition ${
                      showTicketPopover ? 'border-[#FF5A7A] ring-2 ring-[#FF5A7A]/20' : 'border-gray-200 hover:border-[#FF5A7A]'
                    }`}
                    onClick={() => {
                      setShowTicketPopover((v) => !v);
                      setShowDestinasiDropdown(false);
                    }}
                  >
                    <p className="text-xs text-gray-400 mb-1">Jumlah Tiket</p>
                    <div className="flex items-center justify-between text-gray-800">
                      <div className="flex items-center gap-2">
                        <Users size={16} className="text-[#FF5A7A] flex-shrink-0" />
                        <span className="font-medium text-sm">
                          {ticketCount} {ticketCount === 1 ? 'Orang' : 'Orang'}
                        </span>
                      </div>
                      <ChevronDown size={14} className={`text-gray-400 transition-transform ${showTicketPopover ? 'rotate-180' : ''}`} />
                    </div>
                  </div>
                  {showTicketPopover && (
                    <div className="absolute top-full mt-2 left-0 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 p-4">
                      <h4 className="font-bold text-gray-900 text-sm mb-4">Jumlah Pengunjung</h4>
                      <div className="flex items-center justify-between bg-gray-50 rounded-xl p-3">
                        <div>
                          <p className="text-sm font-semibold text-gray-800">Tiket Masuk</p>
                          <p className="text-xs text-gray-400">Dewasa & Anak</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setTicketCount((n) => Math.max(1, n - 1))}
                            className={`w-8 h-8 rounded-full border flex items-center justify-center transition ${
                              ticketCount <= 1
                                ? 'border-gray-200 text-gray-300 cursor-not-allowed'
                                : 'border-[#FF5A7A] text-[#FF5A7A] hover:bg-pink-50'
                            }`}
                            disabled={ticketCount <= 1}
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-6 text-center font-bold text-gray-900">{ticketCount}</span>
                          <button
                            onClick={() => setTicketCount((n) => Math.min(20, n + 1))}
                            className={`w-8 h-8 rounded-full border flex items-center justify-center transition ${
                              ticketCount >= 20
                                ? 'border-gray-200 text-gray-300 cursor-not-allowed'
                                : 'border-[#FF5A7A] text-[#FF5A7A] hover:bg-pink-50'
                            }`}
                            disabled={ticketCount >= 20}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-gray-400 mt-3 text-center">Maksimal 20 tiket per pemesanan</p>
                      <button
                        onClick={() => setShowTicketPopover(false)}
                        className="mt-3 w-full bg-[#FF5A7A] text-white rounded-xl py-2 text-sm font-semibold hover:bg-[#ff3d64] transition"
                      >
                        Konfirmasi
                      </button>
                    </div>
                  )}
                </div>

                {/* Search Button dengan Tooltip */}
                <div className="relative group">
                  <button
                    onClick={handleSearch}
                    className={`w-full rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all py-3 ${
                      selectedDestinasi && visitDate
                        ? 'bg-[#FF5A7A] hover:bg-[#ff3d64] active:scale-95 text-white shadow-lg shadow-pink-200'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                    disabled={!selectedDestinasi || !visitDate}
                  >
                    <Search size={16} />
                    Cari Wisata
                  </button>
                  {(!selectedDestinasi || !visitDate) && (
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-gray-800 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                      Lengkapi destinasi dan tanggal terlebih dahulu
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* HASIL PENCARIAN */}
      {hasSearched && searchResult && (
        <div ref={resultRef} className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-44 pb-4">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Hasil Pencarian</p>
              <h2 className="text-xl font-bold text-gray-900">
                🗺️ {searchResult.name}
              </h2>
              <p className="text-sm text-gray-400 mt-0.5">
                {formattedDate} &nbsp;·&nbsp; {ticketCount} Orang
              </p>
            </div>
            <button
              onClick={() => { setHasSearched(false); setSearchResult(null); }}
              className="text-sm text-gray-400 hover:text-gray-700 flex items-center gap-1 transition"
            >
              <X size={14} /> Hapus hasil
            </button>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-lg overflow-hidden flex flex-col md:flex-row">
            <div className="relative w-full md:w-80 h-56 md:h-auto flex-shrink-0 bg-gradient-to-br from-pink-100 via-pink-50 to-orange-50">
              {getImageUrl(searchResult.image) ? (
                <img
                  src={getImageUrl(searchResult.image)!}
                  alt={searchResult.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <span className="text-6xl">🗺️</span>
                  <span className="text-sm font-semibold text-gray-500 bg-white/80 px-3 py-1 rounded-full">{searchResult.category}</span>
                </div>
              )}
              <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-xs font-semibold text-gray-700 rounded-full px-3 py-1">
                {searchResult.category}
              </span>
            </div>
            <div className="p-6 flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-2xl font-bold text-gray-900">{searchResult.name}</h3>
                  <div className="flex items-center gap-1 bg-yellow-50 rounded-full px-3 py-1">
                    <Star size={14} className="fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-bold text-gray-800">{searchResult.rating}</span>
                  </div>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{searchResult.description}</p>
                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-400 mb-1">Tanggal</p>
                    <p className="text-sm font-semibold text-gray-800">{formattedDate}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-400 mb-1">Pengunjung</p>
                    <p className="text-sm font-semibold text-gray-800">{ticketCount} Orang</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-400 mb-1">Kategori</p>
                    <p className="text-sm font-semibold text-gray-800">{searchResult.category}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                <div>
                  <p className="text-xs text-gray-400">Harga per orang</p>
                  <p className="text-2xl font-extrabold text-[#FF5A7A]">
                    Rp {searchResult.price}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Total: Rp {(
                      parseInt(searchResult.price.replace('.', '')) * ticketCount
                    ).toLocaleString('id-ID')}
                  </p>
                </div>
                <Link href="/wisata">
                  <button className="bg-[#FF5A7A] hover:bg-[#ff3d64] active:scale-95 text-white rounded-xl px-7 py-3 font-bold text-sm transition-all shadow-lg shadow-pink-100">
                    Pesan Sekarang →
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TRUSTED STATISTICS (bg putih) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: '50+', label: 'Destinasi Wisata', icon: '🏝️' },
            { value: '10K+', label: 'Tiket Terjual', icon: '🎫' },
            { value: '4.9', label: 'Rating Pengunjung', icon: '⭐', suffix: '★' },
            { value: '95%', label: 'Kepuasan Pelanggan', icon: '😊', suffix: '%' },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl md:text-3xl font-extrabold text-gray-900">
                {stat.value}
                {stat.suffix && <span className="text-[#FF5A7A] ml-0.5">{stat.suffix}</span>}
              </div>
              <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CAROUSEL REKOMENDASI (bg putih) */}
      <section className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 ${hasSearched ? 'pt-10' : 'pt-10'}`}>
        <div className="flex items-start justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Destinasi Rekomendasi</h2>
            <p className="text-gray-400 mt-1 text-sm">Pilihan terbaik untuk liburanmu di Batu.</p>
          </div>
          <Link href="/wisata">
            <button className="bg-[#FF5A7A] hover:bg-[#ff3d64] text-white rounded-full px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap">
              Lihat semua
            </button>
          </Link>
        </div>

        <div className="relative">
          <button
            onClick={scrollPrev}
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/100 backdrop-blur-sm rounded-full p-2 shadow-md hover:bg-white transition disabled:opacity-30 disabled:cursor-not-allowed -ml-4 ${activeCard === 0 ? 'opacity-0 pointer-events-none' : ''}`}
            disabled={activeCard === 0}
            aria-label="Previous"
          >
            <ChevronLeft size={24} className="text-gray-700" />
          </button>
          <button
            onClick={scrollNext}
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/100 backdrop-blur-sm rounded-full p-2 shadow-md hover:bg-white transition disabled:opacity-30 disabled:cursor-not-allowed -mr-4 ${activeCard === 2 ? 'opacity-0 pointer-events-none' : ''}`}
            disabled={activeCard === 2}
            aria-label="Next"
          >
            <ChevronRight size={24} className="text-gray-700" />
          </button>

          <div
            ref={carouselRef}
            className="flex gap-5 overflow-x-auto pb-4 select-none no-scrollbar"
            style={{ cursor: 'grab', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseLeave}
          >
            <style>{`.no-scrollbar::-webkit-scrollbar { display: none; }`}</style>
            {wisataLoading ? (
              Array(6).fill(0).map((_, i) => (
                <div key={i} className="flex-shrink-0 w-[300px] rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-pulse bg-white">
                  <div className="h-52 bg-gray-200" />
                  <div className="p-4 space-y-2">
                    <div className="h-5 bg-gray-200 rounded w-3/4" />
                    <div className="h-4 bg-gray-200 rounded w-full" />
                  </div>
                </div>
              ))
            ) : carouselItems.length === 0 ? (
              <div className="flex-1 text-center py-12 text-gray-400">Belum ada data wisata</div>
            ) : carouselItems.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-shadow duration-300 flex-shrink-0 w-[300px]"
                style={{ pointerEvents: dragState.current.moved ? 'none' : 'auto' }}
              >
                <div className="relative h-52 overflow-hidden bg-pink-50">
                  {getImageUrl(item.image) ? (
                    <Image
                      src={getImageUrl(item.image)!}
                      alt={item.name}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="320px"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-[#FF5A7A] font-bold text-xl">BatuJourney</span>
                    </div>
                  )}
                  <div className="absolute top-3 left-3">
                    <span className="text-xs font-semibold text-white bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                      {item.category || 'Wisata'}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-base font-bold text-gray-900">{item.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star size={14} className="fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold text-gray-700">{item.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm line-clamp-2 mb-4">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-400">Mulai dari</p>
                      <p className="text-lg font-bold text-gray-900">Rp {Number(item.price).toLocaleString('id-ID')}</p>
                    </div>
                    <Link href={`/wisata/${item.id}`}>
                      <button
                        onMouseDown={(e) => e.stopPropagation()}
                        className="bg-[#FF5A7A] hover:bg-[#ff3d64] text-white rounded-full px-5 py-2 text-sm font-semibold transition-colors"
                      >
                        Pesan
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-4">
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              onClick={() => scrollToGroup(idx)}
              className={`transition-all h-2 rounded-full ${activeCard === idx ? 'w-6 bg-[#FF5A7A]' : 'w-2 bg-gray-300 hover:bg-gray-400'}`}
              aria-label={`Go to group ${idx + 1}`}
            />
          ))}
        </div>
        <p className="text-center text-xs text-gray-300 mt-3 select-none">← Geser atau gunakan tombol panah →</p>
      </section>

      {/* KATEGORI WISATA - Sekarang dengan background abu-abu tipis */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Jelajahi Berdasarkan Kategori</h2>
            <p className="text-gray-400 text-sm mt-2">Temukan wisata sesuai minat Anda</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { name: 'Taman Hiburan', icon: '🎡', slug: 'taman-hiburan' },
              { name: 'Alam & Air Terjun', icon: '🏞️', slug: 'alam' },
              { name: 'Spot Foto', icon: '📸', slug: 'foto' },
              { name: 'Taman Bunga', icon: '🌸', slug: 'taman-bunga' },
              { name: 'Museum', icon: '🚗', slug: 'museum' },
              { name: 'Wisata Malam', icon: '🌙', slug: 'wisata-malam' },
            ].map((cat, idx) => (
              <Link key={idx} href={`/wisata?category=${cat.slug}`}>
                <button className="group flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-200 bg-white text-gray-700 text-sm font-medium hover:border-[#FF5A7A] hover:text-[#FF5A7A] hover:shadow-sm transition-all duration-200">
                  <span className="text-lg">{cat.icon}</span>
                  <span>{cat.name}</span>
                </button>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TOP VALUE (bg putih) */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">Top Value From Us For You</h2>
          <p className="text-gray-400 text-sm mb-14">Try a variety of benefits when using our services</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { icon: <Globe size={28} strokeWidth={1.5} />, title: 'Banyak Pilihan', desc: 'Total 500+ destinasi wisata yang bekerja sama dengan kami' },
              { icon: <PersonStanding size={28} strokeWidth={1.5} />, title: 'Pemandu Terbaik', desc: 'Pemandu wisata berpengalaman lebih dari 10 tahun' },
              { icon: <BookCheck size={28} strokeWidth={1.5} />, title: 'Pemesanan Mudah', desc: 'Proses pembelian tiket yang mudah dan cepat' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center px-4">
                <div className="w-16 h-16 rounded-2xl border border-gray-200 flex items-center justify-center text-gray-700 mb-5 shadow-sm">
                  {item.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{item.desc}</p>
                <button className="text-[#FF5A7A] text-sm font-semibold hover:underline transition">Selengkapnya</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS - Sekarang background abu-abu tipis (dihilangkan gradien) */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Cara Booking Tiket</h2>
            <p className="text-gray-400 text-sm mt-2">Mudah, cepat, dan aman</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Cari Wisata', icon: <Search size={28} />, desc: 'Pilih destinasi favorit Anda' },
              { step: '2', title: 'Pilih Jadwal', icon: <Calendar size={28} />, desc: 'Tentukan tanggal kunjungan' },
              { step: '3', title: 'Bayar Tiket', icon: <BookCheck size={28} />, desc: 'Pembayaran mudah via transfer' },
              { step: '4', title: 'Nikmati Liburan', icon: <Globe size={28} />, desc: 'Tunjukkan e-tiket di lokasi' },
            ].map((item, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-[#FF5A7A] text-white flex items-center justify-center font-bold text-sm shadow-md z-10">
                  {item.step}
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 p-6 pt-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-pink-50 flex items-center justify-center text-[#FF5A7A] mb-4 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-pink-200">
                    <ArrowRight size={16} className="absolute -right-1 -top-1.5 text-pink-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS (bg putih) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Apa Kata Mereka?</h2>
            <p className="text-gray-400 text-sm mt-2">Lebih dari 10.000 pengalaman seru bersama BatuJourney</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Ahmad Fauzi', city: 'Surabaya', rating: 5, text: 'Booking sangat mudah dan cepat. Tiket langsung masuk email. Liburan ke Jatim Park jadi lebih praktis!', avatar: '👨‍💼', destination: 'Jatim Park 1' },
              { name: 'Siti Nurjanah', city: 'Malang', rating: 5, text: 'Pelayanan customer service ramah. Saya salah pilih tanggal, dibantu reschedule tanpa ribet. Rekomendasi banget!', avatar: '👩‍💼', destination: 'Museum Angkut' },
              { name: 'Budi Santoso', city: 'Jakarta', rating: 4, text: 'Harga tiket lebih murah dari loket. Proses refund juga cepat ketika saya batal karena hujan.', avatar: '👨‍💻', destination: 'Coban Rondo' },
            ].map((testi, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className={`${i < testi.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">"{testi.text}"</p>
                <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                  <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center text-xl">{testi.avatar}</div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{testi.name}</p>
                    <p className="text-xs text-gray-400">{testi.city} • {testi.destination}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-2 bg-yellow-50 rounded-full px-4 py-2">
              <Star size={18} className="fill-yellow-400 text-yellow-400" />
              <span className="font-bold text-gray-900">4.9</span>
              <span className="text-gray-400 text-sm">dari 10.000+ ulasan</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROMO BANNER (gradien, tidak diubah) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="relative overflow-hidden rounded-2xl bg-[#EC4899] shadow-xl">
          <div className="absolute inset-0 bg-black/10" />
          <div className="relative z-10 px-8 py-12 md:py-16 text-center text-white">
            <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-3 py-1 text-sm mb-4 backdrop-blur-sm">
              <span>🎉</span> <span>Promo Terbatas</span>
            </div>
            <h3 className="text-2xl md:text-4xl font-bold mb-2">Diskon 20%</h3>
            <p className="text-white/90 mb-6">Untuk booking pertama Anda di BatuJourney</p>
            <Link href="/wisata">
              <button className="bg-white text-orange-600 rounded-full px-8 py-3 font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200">
                Klaim Voucher →
              </button>
            </Link>
          </div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-3xl" />
        </div>
      </section>

      {/* CTA (bg merah, tidak diubah) */}
      <section className="bg-[#FF5A7A] text-white py-14">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Siap Liburan?</h2>
          <p className="mb-6 text-white/85">Booking sekarang dan nikmati pengalaman tak terlupakan di Batu</p>
          <Link href="/wisata">
            <button className="bg-white text-[#FF5A7A] rounded-full px-8 py-3 font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200">
              Booking Sekarang
            </button>
          </Link>
        </div>
      </section>

      {/* FAQ (background gray-50/50 tetap) */}
      <section className="py-16 bg-gray-50/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Pertanyaan Umum</h2>
            <p className="text-gray-400 text-sm mt-2">Segala yang perlu Anda ketahui sebelum booking</p>
          </div>
          <div className="space-y-3">
            <FAQItem question="Bagaimana cara booking tiket?" answer="Pilih destinasi wisata → tentukan tanggal kunjungan → masukkan jumlah tiket → lakukan pembayaran → e-tiket akan dikirim ke email Anda." />
            <FAQItem question="Apakah tiket bisa dibatalkan atau di-refund?" answer="Kebijakan refund tergantung masing-masing wisata. Sebagian besar tiket dapat dibatalkan H-1 sebelum kunjungan dengan potongan 10%. Silakan cek syarat & ketentuan di halaman detail wisata." />
            <FAQItem question="Apakah anak-anak mendapat harga khusus?" answer="Ya, sebagian besar wisata memiliki tiket anak (usia 3-12 tahun) dengan harga lebih murah. Detail harga tersedia saat memilih jumlah tiket." />
            <FAQItem question="Apakah bukti pembayaran wajib ditunjukkan?" answer="Ya, Anda wajib menunjukkan e-tiket (digital atau cetak) beserta KTP/identitas di loket masuk wisata." />
            <FAQItem question="Bagaimana jika hujan saat hari kunjungan?" answer="Tiket tetap berlaku. Untuk wisata outdoor, Anda dapat menghubungi customer service untuk opsi reschedule jika kondisi cuaca ekstrem." />
          </div>
        </div>
      </section>

      {/* MAP MODAL (tidak berubah) */}
      {showMapModal && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowMapModal(false)} />
          <div className="relative z-10 bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col" style={{ maxHeight: '90vh' }}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Pilih Lokasi Anda</h3>
                <p className="text-xs text-gray-400 mt-0.5">Klik pada peta untuk menandai lokasi Anda</p>
              </div>
              <button onClick={() => setShowMapModal(false)} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition">
                <X size={16} className="text-gray-600" />
              </button>
            </div>
            <div className="px-6 py-3 bg-blue-50 border-b border-blue-100 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-blue-700">
                <span>📍</span> <span>Gunakan GPS untuk lokasi otomatis</span>
              </div>
              <button onClick={handleDetectLocation} disabled={isLocating} className="text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-3 py-1.5 transition disabled:opacity-60 flex items-center gap-1.5">
                {isLocating ? (
                  <>
                    <span className="inline-block w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Mendeteksi...
                  </>
                ) : (
                  'Deteksi Lokasi'
                )}
              </button>
            </div>
            <div className="relative flex-1" style={{ minHeight: 380 }}>
              <iframe
                ref={mapRef}
                key={`${mapCenter.lat}-${mapCenter.lng}`}
                src={`https://maps.google.com/maps?q=${mapCenter.lat},${mapCenter.lng}&z=13&output=embed&hl=id`}
                className="w-full h-full border-0"
                style={{ minHeight: 380 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute inset-0 cursor-crosshair" onClick={handleMapClick} title="Klik untuk tandai lokasi" />
              {pinCoords && (
                <div className="absolute pointer-events-none flex flex-col items-center" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -100%)' }}>
                  <div className="w-8 h-8 bg-[#FF5A7A] rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                    <MapPin size={14} className="text-white" />
                  </div>
                  <div className="w-1 h-4 bg-[#FF5A7A] rounded-full" />
                  <div className="w-2 h-1 bg-[#FF5A7A]/40 rounded-full" />
                </div>
              )}
              {!pinCoords && (
                <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 text-sm text-gray-600 shadow pointer-events-none">
                  🖱️ Klik di peta untuk menandai lokasi Anda
                </div>
              )}
            </div>
            <div className="px-6 py-4 border-t border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-pink-50 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-[#FF5A7A]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-400 mb-0.5">Lokasi dipilih</p>
                  {isGeocoding ? (
                    <div className="flex items-center gap-2">
                      <span className="inline-block w-3 h-3 border-2 border-gray-300 border-t-[#FF5A7A] rounded-full animate-spin" />
                      <span className="text-sm text-gray-400">Mencari nama lokasi...</span>
                    </div>
                  ) : pinAddress ? (
                    <p className="text-sm font-semibold text-gray-900 truncate">{pinAddress}</p>
                  ) : (
                    <p className="text-sm text-gray-400 italic">Belum ada lokasi dipilih</p>
                  )}
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setShowMapModal(false)} className="flex-1 border border-gray-200 text-gray-600 rounded-xl py-3 text-sm font-semibold hover:bg-gray-50 transition">
                  Batal
                </button>
                <button onClick={handleConfirmLocation} disabled={!pinAddress || isGeocoding} className={`flex-1 rounded-xl py-3 text-sm font-bold transition-all ${pinAddress && !isGeocoding ? 'bg-[#FF5A7A] hover:bg-[#ff3d64] text-white shadow-lg shadow-pink-100 active:scale-95' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}>
                  ✓ Set Lokasi Ini
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}