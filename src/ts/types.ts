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
  discount?: number | { percentage?: number; amount?: number };
  discountPercent?: number;
  discountPercentage?: number;
  rating?: number;
  popularity?: number;
  blocks?: string[];
};

export type ProductDataResponse = {
  data: Product[];
};
