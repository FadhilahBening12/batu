import api from '@/lib/axios';
import { Wisata } from '@/types';

interface CreateWisataPayload {
  name: string;
  description: string;
  price: number;
  location: string;
  category?: string;
  image: string;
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

  async createWisata(payload: CreateWisataPayload): Promise<Wisata> {
    const response = await api.post('/wisata', payload);
    return response.data;
  },

  async updateWisata(id: number, payload: Partial<CreateWisataPayload>): Promise<Wisata> {
    const response = await api.put(`/wisata/${id}`, payload);
    return response.data;
  },

  async deleteWisata(id: number): Promise<void> {
    await api.delete(`/wisata/${id}`);
  },
};
