import {apiClient} from '../../lib/apiClient';

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export async function fetchProducts(): Promise<Product[]> {
  const {data} = await apiClient.get<Product[]>(`/products`);
  return data;
}

export async function fetchProduct(id: number): Promise<Product> {
  const {data} = await apiClient.get<Product>(`/products/${ id }`);
  return data;
}
