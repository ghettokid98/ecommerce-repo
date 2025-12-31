
export interface ProductType {
  id: number;
  name: string;
  category: string | string[];
  price: number;
  discountPrice?: number; 
  brand: string;
  stock: number;
  shortDescription: string;
  description: string;
  image: string;
  rating: number;
  status: 'new' | 'hot' | 'default' | 'sale';
  tags?: string[]; 
  colors?: string[]; 
  sizes?: string[]; 
  sku?: string; 
}


export type ProductCategoryType = {
  id: number;
  title: string;
  value: string;
  url: string;
  count: number; 
};

export interface BlogType {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  author: string;
  date: string; 
  image: string;
  category?: string;
  tags?: string[];
}





