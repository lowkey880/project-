export interface Category {
  id: number;
  name: string;
}

export interface Vehicle {
  id: number;
  name: string;
  brand: string;
  price: number;
  type: string;
  image: string;
  category: number | Category;
  year?: number;
  engine?: string;
  horsepower?: number;
  description?: string;
  average_rating?: number;
}

export interface Order {
  id: number;
  car_name: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  created_at: string;
  user?: number;
}

export interface Review {
  id: number;
  car_name: string;
  text: string;
  rating: number;
  created_at: string;
  user?: number;
}

export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'warning';
}

export interface AuthResponse {
  access: string;
  refresh: string;
}

export interface OrderCreatePayload {
  car_name: string;
}

export interface ReviewCreatePayload {
  car_name: string;
  text: string;
  rating: number;
}
