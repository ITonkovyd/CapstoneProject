export type CartItem = {
  id: string;
  quantity: number;
};

export type Product = {
  id: string;
  name: string;
  description?: string;
  price: number;
  imageUrl: string;
  category?: string;
  color?: string;
  size?: string;
  salesStatus?: boolean;
  rating?: number;
  popularity?: number;
  blocks?: string[];
};

export type ProductDataResponse = {
  data: Product[];
};
