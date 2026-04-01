import { Provider, Item, Story, Category, Order, Delivery } from "./types";

export const mockProviders: Provider[] = [
  {
    id: "p1",
    name: "Aisha Sharma",
    email: "aisha@example.com",
    role: "PROVIDER",
    avatarUrl: "https://i.pravatar.cc/150?u=p1",
    location: "Koramangala",
    distanceKm: 2.4,
    rating: 4.8,
    totalRentals: 124,
    totalSales: 32,
    verified: true,
    joinDate: "2023-01-15",
  },
  {
    id: "p2",
    name: "Rohan Gupta",
    email: "rohan@example.com",
    role: "PROVIDER",
    avatarUrl: "https://i.pravatar.cc/150?u=p2",
    location: "Indiranagar",
    distanceKm: 4.1,
    rating: 4.5,
    totalRentals: 89,
    totalSales: 15,
    verified: false,
    joinDate: "2023-06-22",
  },
  {
    id: "p3",
    name: "Nisha Patel",
    email: "nisha@example.com",
    role: "PROVIDER",
    avatarUrl: "https://i.pravatar.cc/150?u=p3",
    location: "HSR Layout",
    distanceKm: 1.2,
    rating: 4.9,
    totalRentals: 310,
    totalSales: 150,
    verified: true,
    joinDate: "2022-11-05",
  },
  {
    id: "p4",
    name: "Vikram Singh",
    email: "vikram@example.com",
    role: "PROVIDER",
    avatarUrl: "https://i.pravatar.cc/150?u=p4",
    location: "Whitefield",
    distanceKm: 8.5,
    rating: 4.2,
    totalRentals: 45,
    totalSales: 10,
    verified: false,
    joinDate: "2024-02-10",
  },
];

export const mockItems: Item[] = [
  {
    id: "i1",
    providerId: "p1",
    title: "Zara Sequin Dress",
    description: "Stunning gold sequin mini dress, perfect for cocktail parties.",
    category: "Dresses",
    size: "S",
    brand: "Zara",
    condition: "Excellent",
    imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop",
    forRent: true,
    rentPricePerDay: 499,
    forSale: true,
    salePrice: 2999,
    available: true,
    status: "DEMO",
  },
  {
    id: "i2",
    providerId: "p1",
    title: "H&M Oversized Blazer",
    description: "Beige oversized blazer. Chic and comfortable.",
    category: "Jackets",
    size: "M",
    brand: "H&M",
    condition: "Like New",
    imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&auto=format&fit=crop",
    forRent: true,
    rentPricePerDay: 299,
    forSale: false,
    available: true,
    status: "DEMO",
  },
  {
    id: "i3",
    providerId: "p2",
    title: "Louis Philippe Suit",
    description: "Navy blue formal suit, slim fit.",
    category: "Suits",
    size: "40",
    brand: "Louis Philippe",
    condition: "Good",
    imageUrl: "https://images.unsplash.com/photo-1594938298598-70f11115b047?w=800&auto=format&fit=crop",
    forRent: true,
    rentPricePerDay: 999,
    forSale: true,
    salePrice: 7500,
    available: true,
    status: "DEMO",
  },
  {
    id: "i4",
    providerId: "p3",
    title: "Anita Dongre Lehenga",
    description: "Mint green floral lehenga with delicate embroidery.",
    category: "Ethnic",
    size: "M",
    brand: "Anita Dongre",
    condition: "Like New",
    imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop",
    forRent: true,
    rentPricePerDay: 2500,
    forSale: false,
    available: true,
    status: "DEMO",
  },
  {
    id: "i5",
    providerId: "p3",
    title: "FabIndia Kurta Set",
    description: "Yellow cotton kurta with white palazzos.",
    category: "Ethnic",
    size: "L",
    brand: "FabIndia",
    condition: "Excellent",
    imageUrl: "https://images.unsplash.com/photo-1583391733958-6c68ced3f434?w=800&auto=format&fit=crop",
    forRent: false,
    forSale: true,
    salePrice: 1500,
    available: true,
    status: "DEMO",
  },
  {
    id: "i6",
    providerId: "p4",
    title: "Levis Denim Jacket",
    description: "Classic blue denim jacket with sherpa collar.",
    category: "Jackets",
    size: "L",
    brand: "Levi's",
    condition: "Fair",
    imageUrl: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&auto=format&fit=crop",
    forRent: true,
    rentPricePerDay: 200,
    forSale: true,
    salePrice: 999,
    available: false,
    status: "DEMO",
  },
];

export const mockStories: Story[] = [
  {
    id: "s1",
    providerId: "p1",
    itemId: "i1",
    videoUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop", // placeholder
    thumbnailUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=150&auto=format&fit=crop",
    createdAt: "2024-03-20T10:00:00Z"
  },
  {
    id: "s2",
    providerId: "p3",
    itemId: "i4",
    videoUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop", // placeholder
    thumbnailUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=150&auto=format&fit=crop",
    createdAt: "2024-03-20T11:30:00Z"
  },
  {
    id: "s3",
    providerId: "p2",
    itemId: "i3",
    videoUrl: "https://images.unsplash.com/photo-1594938298598-70f11115b047?w=800&auto=format&fit=crop", // placeholder
    thumbnailUrl: "https://images.unsplash.com/photo-1594938298598-70f11115b047?w=150&auto=format&fit=crop",
    createdAt: "2024-03-20T14:15:00Z"
  }
];

export const mockOrders: Order[] = [
  {
    id: "o1",
    customerId: "c1",
    providerId: "p1",
    itemId: "i1",
    type: "RENT",
    status: "Confirmed",
    totalAmount: 1497,
    rentDays: 3,
    createdAt: "2024-03-21T09:00:00Z",
    updatedAt: "2024-03-21T09:00:00Z"
  },
  {
    id: "o2",
    customerId: "c1",
    providerId: "p3",
    itemId: "i5",
    type: "BUY",
    status: "Delivered",
    totalAmount: 1500,
    createdAt: "2024-03-15T16:20:00Z",
    updatedAt: "2024-03-15T18:00:00Z"
  }
];

export const mockDeliveries: Delivery[] = [
  {
    id: "d1",
    orderId: "o1",
    agentId: "a1",
    pickupLocation: "Koramangala, 5th Block",
    dropoffLocation: "Indiranagar, 100ft Road",
    status: "Pending",
    etaMins: 30
  }
];

// Helper functions
export const getItems = () => mockItems;
export const getItemById = (id: string) => mockItems.find(i => i.id === id);
export const getItemsByProvider = (providerId: string) => mockItems.filter(i => i.providerId === providerId);
export const getProviders = () => mockProviders;
export const getProviderById = (id: string) => mockProviders.find(p => p.id === id);
export const getStories = () => mockStories;
export const getOrders = () => mockOrders;
export const getDeliveries = () => mockDeliveries;
