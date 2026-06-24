export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  displayOrder: number;
}

export interface CartItem {
  menuItemId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  specialInstructions: string;
}

export type PickupType = "dine-in" | "takeout" | "delivery";

export type OrderStatus = "pending" | "confirmed" | "preparing" | "ready" | "completed" | "cancelled";

export interface Order {
  id: string;
  pickupType: PickupType;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt?: string;
}
