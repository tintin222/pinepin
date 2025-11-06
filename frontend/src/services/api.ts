import axios from 'axios';
import type { AxiosInstance } from 'axios';
import type {
  Product,
  Order,
  User,
  PaymentRequest,
  PaymentResponse,
  ApiResponse
} from '../types';

// In production (Vercel), use relative URL. In development, use localhost
const API_BASE_URL = import.meta.env.VITE_API_URL ||
  (import.meta.env.MODE === 'production' ? '/api' : 'http://localhost:3000/api');

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add auth token to requests
    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem('auth-storage');
      if (token) {
        try {
          const authData = JSON.parse(token);
          if (authData.state?.token) {
            config.headers.Authorization = `Bearer ${authData.state.token}`;
          }
        } catch (error) {
          console.error('Error parsing auth token:', error);
        }
      }
      return config;
    });
  }

  // Products
  async getProducts(category?: string): Promise<Product[]> {
    const params = category ? { category } : {};
    const response = await this.client.get<ApiResponse<Product[]>>('/products', { params });
    return response.data.data || [];
  }

  async getProduct(id: string): Promise<Product | null> {
    const response = await this.client.get<ApiResponse<Product>>(`/products/${id}`);
    return response.data.data || null;
  }

  async getFeaturedProducts(): Promise<Product[]> {
    const response = await this.client.get<ApiResponse<Product[]>>('/products/featured');
    return response.data.data || [];
  }

  async searchProducts(query: string): Promise<Product[]> {
    const response = await this.client.get<ApiResponse<Product[]>>('/products/search', {
      params: { q: query },
    });
    return response.data.data || [];
  }

  // Orders
  async createOrder(orderData: Partial<Order>): Promise<Order> {
    const response = await this.client.post<ApiResponse<Order>>('/orders', orderData);
    if (!response.data.data) {
      throw new Error(response.data.error || 'Failed to create order');
    }
    return response.data.data;
  }

  async getOrder(id: string): Promise<Order | null> {
    const response = await this.client.get<ApiResponse<Order>>(`/orders/${id}`);
    return response.data.data || null;
  }

  async getUserOrders(): Promise<Order[]> {
    const response = await this.client.get<ApiResponse<Order[]>>('/orders/user');
    return response.data.data || [];
  }

  // Payment
  async createPayment(paymentData: PaymentRequest): Promise<PaymentResponse> {
    const response = await this.client.post<ApiResponse<PaymentResponse>>(
      '/payments/create',
      paymentData
    );
    if (!response.data.data) {
      throw new Error(response.data.error || 'Failed to create payment');
    }
    return response.data.data;
  }

  async verifyPayment(orderId: string): Promise<boolean> {
    const response = await this.client.get<ApiResponse<{ verified: boolean }>>(
      `/payments/verify/${orderId}`
    );
    return response.data.data?.verified || false;
  }

  // Auth
  async register(email: string, password: string, name?: string): Promise<{ user: User; token: string }> {
    const response = await this.client.post<ApiResponse<{ user: User; token: string }>>(
      '/auth/register',
      { email, password, name }
    );
    if (!response.data.data) {
      throw new Error(response.data.error || 'Registration failed');
    }
    return response.data.data;
  }

  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    const response = await this.client.post<ApiResponse<{ user: User; token: string }>>(
      '/auth/login',
      { email, password }
    );
    if (!response.data.data) {
      throw new Error(response.data.error || 'Login failed');
    }
    return response.data.data;
  }

  async getCurrentUser(): Promise<User | null> {
    const response = await this.client.get<ApiResponse<User>>('/auth/me');
    return response.data.data || null;
  }
}

export const apiService = new ApiService();
export default apiService;
