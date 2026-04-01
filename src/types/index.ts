// 类型定义

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  category?: string;
  brand?: string;
  specs?: {
    key: string;
    value: string;
  }[];
  stock?: number;
  rating?: number;
  reviewCount?: number;
}

export interface Category {
  id: number;
  name: string;
  icon?: string;
}

export interface Banner {
  id: number;
  image: string;
  title?: string;
  link?: string;
}

// API 响应类型
export interface ApiResponse<T> {
  code: number;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}
