// 1. Enum & Interfaces khớp với thiết kế DB của bạn
export type ProductSize = 'S' | 'M' | 'L';
export type PaymentMethod = 'COD' | 'VIETQR';
export type OrderStatus = 'PENDING' | 'SHIPPING' | 'COMPLETED' | 'CANCELLED';

export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  categoryId: string;
  sizes: ProductSize[];
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  id: string;
  productId: string;
  reviewerName: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  size: ProductSize;
  quantity: number;
  price: number;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  totalAmount: number;
  orderDate: string;
  items: OrderItem[]; // Gộp kèm items để dễ render ở OrderScreen
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  size: ProductSize;
  quantity: number;
}

// 2. Dữ liệu mẫu (Mock Data)
export const MOCK_CATEGORIES: Category[] = [
  { id: 'cat_1', name: 'Áo Thun', description: 'Áo thun cotton thoáng mát' },
  { id: 'cat_2', name: 'Áo Khoác', description: 'Áo khoác thời trang, giữ ấm' },
  { id: 'cat_3', name: 'Quần Dài', description: 'Quần jeans và quần tây' },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod_1',
    name: 'Áo Thun Basic Trắng',
    description: 'Chất liệu 100% cotton co giãn 4 chiều, thấm hút mồ hôi cực tốt.',
    price: 199000,
    image: 'https://picsum.photos/seed/ao1/400/400',
    categoryId: 'cat_1',
    sizes: ['S', 'M', 'L'],
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01',
  },
  {
    id: 'prod_2',
    name: 'Áo Thun Oversize Đen',
    description: 'Form rộng phong cách streetwear, vải dày dặn không xù lông.',
    price: 250000,
    image: 'https://picsum.photos/seed/ao2/400/400',
    categoryId: 'cat_1',
    sizes: ['M', 'L'],
    createdAt: '2026-12-02',
    updatedAt: '2026-12-02',
  },
  {
    id: 'prod_3',
    name: 'Áo Khoác Denim Xanh',
    description: 'Áo khoác bò cổ điển, đường may chắc chắn, phù hợp đi chơi.',
    price: 550000,
    image: 'https://picsum.photos/seed/ao3/400/400',
    categoryId: 'cat_2',
    sizes: ['S', 'M', 'L'],
    createdAt: '2026-12-03',
    updatedAt: '2026-12-03',
  },
  {
    id: 'prod_4',
    name: 'Áo Khoác Bomber Kaki',
    description: 'Thiết kế trẻ trung, chống gió nhẹ, có túi trong tiện lợi.',
    price: 480000,
    image: 'https://picsum.photos/seed/ao4/400/400',
    categoryId: 'cat_2',
    sizes: ['M', 'L'],
    createdAt: '2026-12-04',
    updatedAt: '2026-12-04',
  },
  {
    id: 'prod_5',
    name: 'Quần Jeans Slimfit',
    description: 'Quần bò ôm vừa vặn, chất vải mềm mại thoải mái vận động.',
    price: 420000,
    image: 'https://picsum.photos/seed/ao5/400/400',
    categoryId: 'cat_3',
    sizes: ['S', 'M', 'L'],
    createdAt: '2026-12-05',
    updatedAt: '2026-12-05',
  },
  {
    id: 'prod_6',
    name: 'Quần Tây Công Sở Đen',
    description: 'Form đứng lịch lãm, vải chống nhăn cao cấp.',
    price: 390000,
    image: 'https://picsum.photos/seed/ao6/400/400',
    categoryId: 'cat_3',
    sizes: ['S', 'M'],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06',
  },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-20261212-01',
    customerName: 'Nguyễn Văn A',
    phone: '0901234567',
    address: '123 Lê Lợi, Quận 1, TP.HCM',
    paymentMethod: 'COD',
    status: 'PENDING',
    totalAmount: 1299000,
    orderDate: new Date().toLocaleDateString('vi-VN'),
    createdAt: '2026-12-12',
    updatedAt: '2026-12-12',
    items: [
      {
        id: 'oi_1',
        orderId: 'ORD-20261212-01',
        productId: 'prod_1',
        size: 'M',
        quantity: 1,
        price: 199000,
        createdAt: '2026-12-12',
        updatedAt: '2026-12-12',
      },
      {
        id: 'oi_2',
        orderId: 'ORD-20261212-01',
        productId: 'prod_3',
        size: 'L',
        quantity: 2,
        price: 550000,
        createdAt: '2026-12-12',
        updatedAt: '2026-12-12',
      },
    ],
  },
  {
    id: 'ORD-20261217-02',
    customerName: 'Nguyễn Văn A',
    phone: '0901234567',
    address: '123 Lê Lợi, Quận 1, TP.HCM',
    paymentMethod: 'VIETQR',
    status: 'SHIPPING', // <--- Thêm 1 đơn đang giao để test nút 'Đã nhận hàng'
    totalAmount: 420000,
    orderDate: '17/12/2026',
    createdAt: '2026-12-17',
    updatedAt: '2026-12-18',
    items: [
      {
        id: 'oi_3',
        orderId: 'ORD-20261217-02',
        productId: 'prod_5',
        size: 'L',
        quantity: 1,
        price: 420000,
        createdAt: '2026-12-17',
        updatedAt: '2026-12-17',
      },
    ],
  },
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'rev_1',
    productId: 'prod_1',
    reviewerName: 'Minh Tuấn',
    rating: 5,
    comment: 'Vải mặc rất mát, giao hàng nhanh.',
    createdAt: '2026-12-08',
    updatedAt: '2026-12-08',
  },
  {
    id: 'rev_2',
    productId: 'prod_1',
    reviewerName: 'Lan Anh',
    rating: 4,
    comment: 'Form đẹp nhưng hơi mỏng một chút.',
    createdAt: '2026-12-09',
    updatedAt: '2026-12-09',
  },
];

export const MOCK_CART_ITEMS: CartItem[] = [
  {
    productId: 'prod_1',
    name: 'Áo Thun Basic Trắng',
    price: 199000,
    image: 'https://picsum.photos/seed/ao1/400/400',
    size: 'M',
    quantity: 1,
  },
  {
    productId: 'prod_3',
    name: 'Áo Khoác Denim Xanh',
    price: 550000,
    image: 'https://picsum.photos/seed/ao3/400/400',
    size: 'L',
    quantity: 2,
  },
];