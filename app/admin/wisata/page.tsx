'use client';

import { useEffect, useState, useRef } from 'react';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { motion, AnimatePresence } from 'framer-motion';
import { getAllWisata, createWisata, updateWisata, deleteWisata } from '@/lib/api';
import { Wisata } from '@/types';
import { toast } from 'sonner';
import ProtectedRoute from '@/components/ProtectedRoute';
import { getImageUrl } from '@/lib/utils';
import {
  Plus, Pencil, Trash2, X, ImageIcon, MapPin, Tag,
  DollarSign, FileText, RefreshCw, Search
} from 'lucide-react';
import Image from 'next/image';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

const CATEGORIES = ['Wahana Bermain', 'Wisata Alam', 'Edukasi & Budaya', 'Kuliner & Santai', 'Museum', 'Air Terjun', 'Wisata Malam', 'Spot Foto'];

interface FormState {
  name: string;
  description: string;
  price: string;
  location: string;
  category: string;
}

const emptyForm: FormState = { name: '', description: '', price: '', location: '', category: '' };

export default function AdminWisataPage() {
  const [wisataList, setWisataList] = useState<Wisata[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<Wisata | null>(null);
  const [formData, setFormData] = useState<FormState>(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [search, setSearch] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await getAllWisata();
      setWisataList(Array.isArray(data) ? data : []);
    } catch (err) {
      toast.error('Gagal memuat data wisata');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const openModal = (wisata?: Wisata) => {
    if (wisata) {
      setEditing(wisata);
      setFormData({
        name: wisata.name,
        description: wisata.description,
        price: wisata.price.toString(),
        location: wisata.location,
        category: wisata.category || '',
      });
      // Show existing image preview
      const existing = getImageUrl(wisata.image);
      setImagePreview(existing);
    } else {
      setEditing(null);
      setFormData(emptyForm);
      setImagePreview(null);
    }
    setImageFile(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditing(null);
    setFormData(emptyForm);
    setImageFile(null);
    setImagePreview(null);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Ukuran gambar maksimal 5MB');
      return;
    }
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.description || !formData.price || !formData.location) {
      toast.error('Isi semua kolom yang wajib');
      return;
    }
    if (!editing && !imageFile) {
      toast.error('Pilih gambar wisata terlebih dahulu');
      return;
    }

    setIsSubmitting(true);
    const payload = new FormData();
    payload.append('name', formData.name);
    payload.append('description', formData.description);
    payload.append('price', formData.price);
    payload.append('location', formData.location);
    if (formData.category) payload.append('category', formData.category);
    if (imageFile) payload.append('image', imageFile);

    try {
      if (editing) {
        await updateWisata(editing.id, payload);
        toast.success('Wisata berhasil diperbarui! ✅');
      } else {
        await createWisata(payload);
        toast.success('Wisata berhasil ditambahkan! 🎉');
      }
      closeModal();
      fetchData();
    } catch (err: any) {
      toast.error(err?.message || 'Terjadi kesalahan. Coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteWisata(id);
      toast.success('Wisata berhasil dihapus');
      setDeleteConfirm(null);
      fetchData();
    } catch (err: any) {
      toast.error(err?.message || 'Gagal menghapus. Mungkin wisata ini sedang digunakan.');
    }
  };

  const filtered = wisataList.filter(w =>
    w.name.toLowerCase().includes(search.toLowerCase()) ||
    (w.location || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ProtectedRoute allowedRoles={['ADMIN']}>
      <div className={`${jakarta.className} min-h-screen bg-gray-50`}>
        {/* Header */}
        <section className="bg-[#FF5A7A] text-white py-14 -mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl md:text-3xl font-extrabold">Kelola Wisata</h1>
                <p className="text-white/80 text-sm mt-1">Tambah, edit, dan hapus destinasi wisata</p>
              </div>
              <button
                onClick={() => openModal()}
                className="flex items-center gap-2 bg-white text-[#FF5A7A] rounded-xl px-5 py-2.5 font-bold text-sm hover:bg-pink-50 transition shadow-lg"
              >
                <Plus size={16} /> Tambah Wisata
              </button>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-5">
          {/* Search + Refresh */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Cari nama atau lokasi wisata..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#FF5A7A] focus:ring-2 focus:ring-[#FF5A7A]/20 outline-none text-sm text-gray-800"
              />
            </div>
            <button onClick={fetchData} className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#FF5A7A] transition font-medium border border-gray-200 rounded-xl px-3 py-2.5">
              <RefreshCw size={13} /> Refresh
            </button>
            <span className="text-xs text-gray-400 font-medium">{filtered.length} destinasi</span>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm animate-pulse overflow-hidden">
                  <div className="h-44 bg-gray-100" />
                  <div className="p-4 space-y-2">
                    <div className="h-5 bg-gray-100 rounded w-2/3" />
                    <div className="h-4 bg-gray-100 rounded w-1/2" />
                    <div className="h-4 bg-gray-100 rounded w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-4xl mb-3">🏝️</p>
              <p className="text-gray-400 text-sm mb-4">
                {search ? 'Tidak ada wisata yang cocok dengan pencarian' : 'Belum ada wisata. Tambahkan yang pertama!'}
              </p>
              {!search && (
                <button onClick={() => openModal()} className="bg-[#FF5A7A] text-white rounded-xl px-5 py-2 text-sm font-bold hover:bg-[#ff3d64] transition">
                  + Tambah Wisata
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((w, i) => (
                <motion.div
                  key={w.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden group"
                >
                  {/* Image */}
                  <div className="relative h-44 bg-gradient-to-br from-pink-50 to-orange-50 overflow-hidden">
                    {getImageUrl(w.image) ? (
                      <Image
                        src={getImageUrl(w.image)!}
                        alt={w.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="400px"
                        onError={(e) => {
                          const el = e.target as HTMLImageElement;
                          el.style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <ImageIcon size={40} className="text-pink-200" />
                      </div>
                    )}
                    {w.category && (
                      <span className="absolute top-2 left-2 bg-white/90 backdrop-blur text-xs font-semibold text-gray-700 rounded-full px-2 py-0.5">
                        {w.category}
                      </span>
                    )}
                    {/* Action buttons overlay */}
                    <div className="absolute top-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => openModal(w)}
                        className="w-8 h-8 bg-white rounded-lg shadow flex items-center justify-center hover:bg-blue-50 transition"
                        title="Edit"
                      >
                        <Pencil size={13} className="text-blue-600" />
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(w.id)}
                        className="w-8 h-8 bg-white rounded-lg shadow flex items-center justify-center hover:bg-red-50 transition"
                        title="Hapus"
                      >
                        <Trash2 size={13} className="text-red-500" />
                      </button>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 text-sm mb-1 line-clamp-1">{w.name}</h3>
                    <div className="flex items-center gap-1 text-xs text-gray-400 mb-2">
                      <MapPin size={11} /> {w.location}
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-2 mb-3">{w.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#FF5A7A]">
                        Rp {Number(w.price).toLocaleString('id-ID')}
                      </span>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => openModal(w)}
                          className="text-xs border border-gray-200 text-gray-600 hover:border-[#FF5A7A] hover:text-[#FF5A7A] rounded-lg px-2.5 py-1 font-semibold transition flex items-center gap-1"
                        >
                          <Pencil size={11} /> Edit
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(w.id)}
                          className="text-xs border border-gray-200 text-red-500 hover:border-red-300 hover:bg-red-50 rounded-lg px-2.5 py-1 font-semibold transition flex items-center gap-1"
                        >
                          <Trash2 size={11} /> Hapus
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* ── Modal Tambah/Edit ── */}
        <AnimatePresence>
          {isModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={closeModal}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
              >
                {/* Modal Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
                  <h2 className="text-lg font-extrabold text-gray-900">
                    {editing ? '✏️ Edit Wisata' : '➕ Tambah Wisata Baru'}
                  </h2>
                  <button onClick={closeModal} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition">
                    <X size={16} className="text-gray-600" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  {/* Image Upload */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
                      <ImageIcon size={14} />
                      Gambar Wisata {!editing && <span className="text-red-400">*</span>}
                    </label>
                    <div
                      className="relative h-40 rounded-xl border-2 border-dashed border-gray-200 hover:border-[#FF5A7A] transition cursor-pointer overflow-hidden group"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {imagePreview ? (
                        <>
                          <Image src={imagePreview} alt="Preview" fill className="object-cover" sizes="500px" />
                          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                            <span className="text-white text-xs font-semibold bg-black/50 px-3 py-1 rounded-full">
                              Ganti Gambar
                            </span>
                          </div>
                        </>
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                          <ImageIcon size={32} className="text-gray-300 group-hover:text-[#FF5A7A] transition" />
                          <p className="text-sm text-gray-400 group-hover:text-[#FF5A7A] transition font-medium">
                            Klik untuk upload gambar
                          </p>
                          <p className="text-xs text-gray-300">JPG, PNG, WEBP · Maks. 5MB</p>
                        </div>
                      )}
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                    {imageFile && (
                      <p className="text-xs text-green-600 mt-1 font-medium">
                        ✅ {imageFile.name} ({(imageFile.size / 1024).toFixed(0)} KB)
                      </p>
                    )}
                  </div>

                  {/* Nama */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Nama Wisata <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="cth: Jatim Park 1"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#FF5A7A] focus:ring-2 focus:ring-[#FF5A7A]/20 outline-none text-sm text-gray-800 transition"
                    />
                  </div>

                  {/* Deskripsi */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-1">
                      <FileText size={13} /> Deskripsi <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      placeholder="Deskripsi singkat wisata..."
                      value={formData.description}
                      onChange={e => setFormData({ ...formData, description: e.target.value })}
                      required
                      rows={3}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#FF5A7A] focus:ring-2 focus:ring-[#FF5A7A]/20 outline-none text-sm text-gray-800 transition resize-none"
                    />
                  </div>

                  {/* Harga + Lokasi */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-1">
                        <DollarSign size={13} /> Harga (Rp) <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="number"
                        placeholder="150000"
                        value={formData.price}
                        onChange={e => setFormData({ ...formData, price: e.target.value })}
                        required
                        min="0"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#FF5A7A] focus:ring-2 focus:ring-[#FF5A7A]/20 outline-none text-sm text-gray-800 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-1">
                        <MapPin size={13} /> Lokasi <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="cth: Kota Batu"
                        value={formData.location}
                        onChange={e => setFormData({ ...formData, location: e.target.value })}
                        required
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#FF5A7A] focus:ring-2 focus:ring-[#FF5A7A]/20 outline-none text-sm text-gray-800 transition"
                      />
                    </div>
                  </div>

                  {/* Kategori */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-1">
                      <Tag size={13} /> Kategori
                    </label>
                    <select
                      value={formData.category}
                      onChange={e => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#FF5A7A] focus:ring-2 focus:ring-[#FF5A7A]/20 outline-none text-sm text-gray-800 transition bg-white"
                    >
                      <option value="">-- Pilih Kategori --</option>
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-[#FF5A7A] hover:bg-[#ff3d64] disabled:opacity-60 text-white rounded-xl py-3 font-bold text-sm transition-all active:scale-95 shadow-lg shadow-pink-100"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Menyimpan...
                        </span>
                      ) : editing ? 'Simpan Perubahan' : 'Tambah Wisata'}
                    </button>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="flex-1 border border-gray-200 text-gray-600 hover:border-[#FF5A7A] hover:text-[#FF5A7A] rounded-xl py-3 font-bold text-sm transition"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* ── Delete Confirm Modal ── */}
        <AnimatePresence>
          {deleteConfirm !== null && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={() => setDeleteConfirm(null)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl text-center"
              >
                <div className="text-5xl mb-3">🗑️</div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">Hapus Wisata?</h3>
                <p className="text-gray-500 text-sm mb-5">
                  Wisata tidak bisa dihapus jika sedang digunakan di data booking.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleDelete(deleteConfirm)}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-xl py-2.5 font-bold text-sm transition"
                  >
                    Ya, Hapus
                  </button>
                  <button
                    onClick={() => setDeleteConfirm(null)}
                    className="flex-1 border border-gray-200 text-gray-600 rounded-xl py-2.5 font-bold text-sm hover:bg-gray-50 transition"
                  >
                    Batal
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </ProtectedRoute>
  );
}