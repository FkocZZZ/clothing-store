import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import {
  CartItem,
  Category,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  Review
} from './mockData';

export const API_URL =  process.env.EXPO_PUBLIC_API_URL || 'http://192.168.1.5:3000';

export interface ShippingInfo {
  customerName: string;
  phone: string;
  address: string;
}

export type CreateProductPayload = Omit<Product, 'id' | 'createdAt' | 'updatedAt'>;
export type CreateReviewPayload = Omit<Review, 'id' | 'createdAt' | 'updatedAt'>;
export interface CreateOrderPayload {
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: PaymentMethod;
  totalAmount: number;
  orderDate: string;
  items: { productId: string; size: string; quantity: number; price: number }[];
}

interface AppState {
  categories: Category[];
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  reviews: Review[];
  shippingInfo: ShippingInfo;
  isLoading: boolean;

  // 1. Fetch dữ liệu từ API (Sẵn sàng cho Render/DB sau này)
  fetchInitialData: () => Promise<void>;

  // 2. Products (CRUD)
  addProduct: (payload: CreateProductPayload) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;

  // 3. Cart (Lưu RAM + AsyncStorage)
  addToCart: (item: CartItem) => void;
  updateCartQty: (productId: string, size: string, delta: number) => void;
  removeFromCart: (productId: string, size: string) => void;

  // 4. Orders
  placeOrder: (payload: CreateOrderPayload) => Promise<void>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;

  // 5. Reviews
  addReview: (payload: CreateReviewPayload) => Promise<void>;
  
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      categories: [],
      products: [],
      cart: [],
      orders: [],
      reviews: [],
      shippingInfo: { customerName: '', phone: '', address: '' },
      isLoading: false,

      // --- FETCH DATA
      fetchInitialData: async () => {
        set({ isLoading: true });
        try {
          const [catRes, prodRes, ordRes, revRes] = await Promise.all([
            fetch(`${API_URL}/categories`),
            fetch(`${API_URL}/products`),
            fetch(`${API_URL}/orders`),
            fetch(`${API_URL}/reviews`),
          ]);

          const categories = await catRes.json();
          const products = await prodRes.json();
          const orders = await ordRes.json();
          const reviews = await revRes.json()

          // console.log('RAW CATEGORIES:', JSON.stringify(categories).slice(0, 150));
          // console.log('RAW PRODUCTS:', JSON.stringify(products).slice(0, 150));

          set({
            categories: Array.isArray(categories) ? categories : [],
            products: Array.isArray(products) ? products : [],
            orders: Array.isArray(orders) ? orders : [],
            reviews: Array.isArray(reviews) ? reviews : [],
          });
        }catch (error) {
          console.error('Lỗi tải dữ liệu từ server:', error);
        } finally {
          set({ isLoading: false });
        }
      },

      // --- PRODUCTS ---
      addProduct: async (payload) => {
        set({ isLoading: true });
        try {
          const res = await fetch(`${API_URL}/products`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error('Tạo sản phẩm thất bại');
          const createdProduct: Product = await res.json();

          set((state) => ({
            products: [createdProduct, ...state.products],
          }));
        } finally {
          set({ isLoading: false });
        }
      },

      deleteProduct: async (productId) => {
        set({ isLoading: true });
        try {
          const res = await fetch(`${API_URL}/products/${productId}`, {
            method: 'DELETE',
          });
          if (!res.ok) throw new Error('Xóa sản phẩm thất bại');

          set((state) => ({
            products: state.products.filter((p) => p.id !== productId),
            cart: state.cart.filter((c) => c.productId !== productId),
          }));
        } finally {
          set({ isLoading: false });
        }
      },

      // --- CART (Chỉ chạy local trên máy) ---
      addToCart: (newItem) =>
        set((state) => {
          const existIndex = state.cart.findIndex(
            (i) => i.productId === newItem.productId && i.size === newItem.size
          );
          if (existIndex > -1) {
            const updated = [...state.cart];
            updated[existIndex].quantity += newItem.quantity;
            return { cart: updated };
          }
          return { cart: [...state.cart, newItem] };
        }),

      updateCartQty: (productId, size, delta) =>
        set((state) => ({
          cart: state.cart
            .map((i) =>
              i.productId === productId && i.size === size
                ? { ...i, quantity: i.quantity + delta }
                : i
            )
            .filter((i) => i.quantity > 0),
        })),

      removeFromCart: (productId, size) =>
        set((state) => ({
          cart: state.cart.filter((i) => !(i.productId === productId && i.size === size)),
        })),

      // --- ORDERS ---
      placeOrder: async (payload) => {
        set({ isLoading: true });
        try {
          const res = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error('Đặt hàng thất bại');
          const createdOrder: Order = await res.json();

          set((state) => ({
            orders: [createdOrder, ...state.orders],
            cart: [], // Xóa giỏ hàng sau khi tạo đơn thành công
            shippingInfo: {
              customerName: payload.customerName,
              phone: payload.phone,
              address: payload.address,
            },
          }));
        } finally {
          set({ isLoading: false });
        }
      },

      updateOrderStatus: async (orderId, status) => {
        set({ isLoading: true });
        try {
          const res = await fetch(`${API_URL}/orders/${orderId}/status`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status }),
          });
          if (!res.ok) throw new Error('Cập nhật trạng thái thất bại');
          const updatedOrder: Order = await res.json();

          set((state) => ({
            orders: state.orders.map((o) => (o.id === orderId ? updatedOrder : o)),
          }));
        } finally {
          set({ isLoading: false });
        }
      },

      // --- REVIEWS ---
      addReview: async (payload) => {
        set({ isLoading: true });
        try {
          const res = await fetch(`${API_URL}/reviews`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error('Gửi đánh giá thất bại');
          const createdReview: Review = await res.json();

          set((state) => ({
            reviews: [createdReview, ...state.reviews],
          }));
        } finally {
          set({ isLoading: false });
        }
      },
    }),
    {
      name: 'fashion-shop-storage-v1',
      storage: createJSONStorage(() => AsyncStorage),
      // Chỉ lưu giỏ hàng vào AsyncStorage, còn Products/Orders/Reviews luôn lấy mới từ MySQL
      partialize: (state) => ({
        cart: state.cart,
        shippingInfo: state.shippingInfo,
      }),
    }
  )
);
