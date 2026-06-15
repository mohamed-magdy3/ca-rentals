export interface Landlord {
  id: string;
  name: string;
  avatar: string;
  role: string;
  bio: string;
  rating: number;
  responseRate: string;
  responseTime: string;
}

export interface TourRoom {
  id: string;
  name: string;
  image: string;
  description: string;
  hotspots: {
    id: string;
    label: string;
    targetRoomId: string;
    x: number; // percentage from left (0-100)
    y: number; // percentage from top (0-100)
  }[];
}

export interface Property {
  id: string;
  title: string;
  description: string;
  city: string;
  neighborhood: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  address: string;
  coordinates: { x: number; y: number }; // Relative percentage coordinates for our custom map
  latitude: number;
  longitude: number;
  images: string[];
  amenities: string[];
  isAvailable: boolean;
  availableFrom: string; // ISO date string (YYYY-MM-DD)
  hasVirtualTour: boolean;
  tourRooms: TourRoom[];
  landlord: Landlord;
  featured: boolean;
}

export interface Message {
  id: string;
  sender: 'tenant' | 'landlord';
  text: string;
  timestamp: string; // ISO date string
  isRead?: boolean;
}

export interface ChatThread {
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  landlord: Landlord;
  messages: Message[];
  isTyping?: boolean;
}

export interface SearchFilters {
  city: string;
  minPrice: number;
  maxPrice: number;
  bedrooms: string; // 'any', '1', '2', '3+'
  bathrooms: string; // 'any', '1', '2+'
  amenities: string[];
  hasVirtualTour: boolean;
  availableOnly: boolean;
}
