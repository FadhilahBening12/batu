import api from '@/lib/axios';
import { Wisata } from '@/types';

// ✅ Pakai FormData karena ada upload file gambar (multipart/form-data)
interface CreateWisataPayload {
  name: string;
  description: string;
  price: number;
  location: string;
  image: File; // ✅ File, bukan string
}

export const wisataService = {
  async getAllWisata(): Promise<Wisata[]> {
    const response = await api.get('/wisata');
    return response.data;
  },

  async getWisataById(id: number): Promise<Wisata> {
    const response = await api.get(`/wisata/${id}`);
    return response.data;
  },

  // ✅ DIPERBAIKI: kirim sebagai FormData bukan JSON
  async createWisata(payload: CreateWisataPayload): Promise<Wisata> {
    const formData = new FormData();
    formData.append('name', payload.name);
    formData.append('description', payload.description);
    formData.append('price', String(payload.price));
    formData.append('location', payload.location);
    formData.append('image', payload.image); // File object

    const response = await api.post('/wisata', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // ✅ DIPERBAIKI: kirim sebagai FormData, image opsional
  async updateWisata(id: number, payload: Partial<CreateWisataPayload>): Promise<Wisata> {
    const formData = new FormData();
    if (payload.name)        formData.append('name', payload.name);
    if (payload.description) formData.append('description', payload.description);
    if (payload.price)       formData.append('price', String(payload.price));
    if (payload.location)    formData.append('location', payload.location);
    if (payload.image)       formData.append('image', payload.image); // Opsional

    const response = await api.put(`/wisata/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async deleteWisata(id: number): Promise<void> {
    await api.delete(`/wisata/${id}`);
  },
};