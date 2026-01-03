export interface Product {
  slug: string;
  name: string;
  category: string;
  sector: string[];
  price: string;
  image: string;
  shortDesc?: string;
  longDesc?: string;
}

export interface Sector {
  slug: string;
  name: string;
  description: string;
  heroImage: string;
}
