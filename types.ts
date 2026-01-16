
// @description Define shared interfaces for the application to ensure type safety and resolve module import errors.
export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  imageUrl: string;
  isHot?: boolean;
  isNew?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}
