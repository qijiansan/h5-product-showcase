import axios from 'axios';
import type { Product, Category, Banner, ApiResponse, PaginatedResponse } from '../types';

// API 基础地址 - 使用 Cloudflare Workers 后端
const BASE_URL = 'https://api.3tree.top';

// 创建 axios 实例
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    // 可以在这里添加 token（如果需要）
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    console.error('API Error:', error);
    throw error;
  }
);

// 获取推荐产品列表
export const getRecommendedProducts = async (page = 1, pageSize = 20) => {
  const response = await api.get<ApiResponse<PaginatedResponse<Product>>>(
    '/api/products/recommended',
    {
      params: { page, pageSize },
    }
  );
  return response.data;
};

// 获取产品详情
export const getProductDetail = async (id: number) => {
  const response = await api.get<ApiResponse<Product>>(
    `/api/products/${id}`
  );
  return response.data;
};

// 获取分类列表
export const getCategories = async () => {
  const response = await api.get<ApiResponse<Category[]>>(
    '/api/categories'
  );
  return response.data;
};

// 获取轮播图
export const getBanners = async () => {
  const response = await api.get<ApiResponse<Banner[]>>(
    '/api/banners'
  );
  return response.data;
};

// 搜索产品
export const searchProducts = async (keyword: string, page = 1, pageSize = 20) => {
  const response = await api.get<ApiResponse<PaginatedResponse<Product>>>(
    '/api/products/search',
    {
      params: { keyword, page, pageSize },
    }
  );
  return response.data;
};
