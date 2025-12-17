
export enum Page {
  HOME = 'home',
  MENU = 'menu',
  RESERVATIONS = 'reservations',
  CONTACT = 'contact',
  ADMIN = 'admin'
}

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: number;
  category: 'aperitive' | 'salate' | 'peste' | 'fel-principal' | 'garnituri' | 'desert' | 'bauturi' | 'bere' | 'cafea' | 'spirtoase';
  image?: string;
  isVegetarian?: boolean;
  weight?: string;
  calories?: string;
}

export interface ReservationData {
  date: string;
  time: string;
  guests: number;
  name: string;
  phone: string;
  notes?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface SiteContent {
  general: {
    address: string;
    phone: string;
    email: string;
    hours: string;
  };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    storyTitle: string;
    storyText: string;
  };
  popup: {
    isActive: boolean;
    title: string;
    message: string;
    image?: string;
  };
}
