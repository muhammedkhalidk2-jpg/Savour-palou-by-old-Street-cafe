export interface Dish {
  id: string;
  name: string;
  category: 'pulao' | 'bakery-cafe' | 'grill-sides' | 'drinks';
  price: string;
  description: string;
  image: string;
  isPopular: boolean;
  spicyLevel?: 1 | 2 | 3;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface Reservation {
  name: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  specialRequests?: string;
}

export interface ContactFormInput {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}
