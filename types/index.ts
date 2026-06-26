export type MenuCategory =
  | "ulam"
  | "mains"
  | "seafood"
  | "rice-noodles"
  | "drinks"
  | "desserts";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  isSignature?: boolean;
  category: MenuCategory;
}

export interface DishItem {
  id: string;
  name: string;
  malay?: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: "interior" | "exterior" | "food";
  width: number;
  height: number;
}
