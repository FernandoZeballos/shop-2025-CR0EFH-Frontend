import { User } from "../../interfaces/user.interface";

export interface OrderItem {
  id: string;
  quantity: number;
  priceAtPurchase: number;
  product: {
    id: string;
    title: string;
    price: number;
    slug: string;
    images: string[];
  };
}

export interface Order {
  id: string;
  status: string;
  total: number;
  createdAt: string;
  user: User;
  items: OrderItem[];
}
