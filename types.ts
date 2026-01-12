
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export enum Category {
  ALL = 'الكل',
  ELECTRONICS = 'إلكترونيات',
  FASHION = 'أزياء',
  HOME = 'المنزل',
  PERFUMES = 'عطور',
  WATCHES = 'ساعات',
  ENTERTAINMENT = 'ترفيه',
  CARS = 'سيارات'
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
