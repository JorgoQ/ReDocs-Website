
export interface Service {
  id: string;
  title: string;
  category: 'Energy' | 'Environmental' | 'Safety';
  description: string;
  icon: string;
  lawReference?: string;
  fullDescription: string;
  requirements: string[];
  deadlines?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  title: string;
  company: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  imageUrl: string;
}

export interface Stat {
  value: string;
  label: string;
}
