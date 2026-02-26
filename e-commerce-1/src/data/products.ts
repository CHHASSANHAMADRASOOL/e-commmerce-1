export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Business Laptop",
    price: 1200,
    image: "https://electronikz.com/images/hp-2024-latest-15-6-touch-laptop-review_thumbnail.jpg"
  },
  {
    id: 2,
    name: "Premium Headphones",
    price: 350,
    image: "https://m.media-amazon.com/images/I/71h1F4weqRL.jpg"
  },
  {
    id: 3,
    name: "iPhone 14 Pro",
    price: 500,
    image: "https://iqmobile.ba/wp-content/uploads/2022/09/Slika-2.jpg.jpg"
  }
];