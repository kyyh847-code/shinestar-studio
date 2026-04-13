export interface Service {
  id: string;
  title: string;
  description: string;
  duration: string;
  price: string;
  icon: string;
  features: string[];
  image: string;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  service: string;
  date: string;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Celebrity {
  id: string;
  name: string;
  profession: string;
  quote: string;
  image?: string;
}

export interface WhyChooseItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  stat?: string;
  statLabel?: string;
}

export interface ContactInfo {
  studioName: string;
  tagline: string;
  address: string;
  phone: string;
  instagram: string;
  email: string;
  mapUrl: string;
  mapEmbed: string;
  hours: string;
}
