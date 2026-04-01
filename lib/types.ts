export type UserRole = "CUSTOMER" | "PROVIDER" | "DELIVERY_AGENT";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface Provider extends User {
  role: "PROVIDER";
  location: string;
  distanceKm: number;
  rating: number;
  totalRentals: number;
  totalSales: number;
  verified: boolean;
  joinDate: string;
}

export type Category = 
  | "All" 
  | "Dresses" 
  | "Jackets" 
  | "Suits" 
  | "Ethnic" 
  | "Tops" 
  | "Bottoms" 
  | "Accessories";

export type Condition = "Like New" | "Excellent" | "Good" | "Fair";

export interface Item {
  id: string;
  providerId: string;
  title: string;
  description: string;
  category: Category;
  size: string;
  brand: string;
  condition: Condition;
  imageUrl: string;
  
  // Pricing
  forRent: boolean;
  rentPricePerDay?: number;
  
  forSale: boolean;
  salePrice?: number;

  available: boolean;
  status: "LIVE" | "DEMO";
}

export interface Story {
  id: string;
  providerId: string;
  itemId: string;
  videoUrl: string; // or imageUrl if we mock with imgs
  thumbnailUrl: string;
  createdAt: string;
}

export type OrderStatus = "Confirmed" | "Picked Up" | "Delivered" | "Returned";

export interface Order {
  id: string;
  customerId: string;
  providerId: string;
  itemId: string;
  type: "RENT" | "BUY";
  status: OrderStatus;
  totalAmount: number;
  rentDays?: number;
  createdAt: string;
  updatedAt: string;
}

export type DeliveryStatus = "Pending" | "In Transit" | "Completed";

export interface Delivery {
  id: string;
  orderId: string;
  agentId: string;
  pickupLocation: string;
  dropoffLocation: string;
  status: DeliveryStatus;
  etaMins: number; // e.g. 30
}
