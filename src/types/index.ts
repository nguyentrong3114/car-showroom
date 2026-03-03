import { ReactNode } from "react";

// Dùng cho các section demo / tĩnh (homepage, featured cars...)
export interface FeaturedCarCard {
  id: number;
  name: string;
  price: string;
  image: string;
  year: number;
  fuel: string;
}

// Kiểu xe đồng bộ với DB (MongoDB/Mongoose Car)
export interface Car {
  _id: string;
  name: string;
  slug: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  discountPrice?: number;
  fuel: string;
  transmission: string;
  condition: "New" | "Used";
  mileage?: number;
  seats?: number;
  colors?: string[];
  images?: string[];
  introVideoUrl?: string;
  isFeatured?: boolean;
}

export interface Feature {
  icon: ReactNode;
  title: string;
  description: string;
}
