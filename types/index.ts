export interface User {
  id: number;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface Wisata {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  location: string;
  rating?: number;
  reviews?: number;
  category?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Booking {
  id: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  wisataId: number;
  wisata?: Wisata;
  totalTicket: number;
  visitDate: string;
  totalPrice: number;
  paymentStatus: 'PENDING' | 'VERIFIED' | 'REJECTED';
  paymentProof?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
  search?: string;
  category?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiError {
  response?: {
    status: number;
    data: {
      message: string;
    };
  };
  message: string;
}