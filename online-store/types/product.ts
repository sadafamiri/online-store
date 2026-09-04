export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: "Electronics" | "Clothing" | "Shoes" | "Accessories";
  image: string;
  rating: number;
  stock: number;
}