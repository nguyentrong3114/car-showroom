import { ReactNode } from "react";

export interface Car {
  id: number;
  name: string;
  price: string;
  image: string;
  year: number;
  fuel: string;
}

export interface Feature {
  icon: ReactNode;
  title: string;
  description: string;
}
