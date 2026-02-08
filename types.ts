
export interface Review {
  id: string;
  author: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export enum AppRoute {
  HOME = 'home',
  EDITOR = 'editor',
  REVIEWS = 'reviews',
  CONTACT = 'contact',
  PRIVACY = 'privacy',
  TERMS = 'terms'
}
