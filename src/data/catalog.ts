export const brands = [
  ["chanel", "CHANEL"],
  ["jo-malone", "Jo Malone"],
  ["curology", "Curology"],
  ["dior", "Dior"],
  ["chloe", "Chloe"],
  ["zara", "ZARA"],
] as const;

export const chanelDescription =
  "N°5，女性魅力的極致精髓。散發柔美澄透的乙醛花束香氣。經典傳奇香氛，蘊藏於極簡設計的獨特瓶身。";

export const products = [
  {
    id: "signature-noir",
    name: "Signature Noir",
    brand: "zara",
    image: "products1",
    price: 1380,
    original: 1580,
  },
  {
    id: "poppy-and-barley",
    name: "Poppy & Barley",
    brand: "jo-malone",
    image: "index6",
    price: 1380,
    original: 1580,
  },
  {
    id: "chance",
    name: "Chance",
    brand: "chanel",
    image: "products3",
    price: 3680,
  },
  {
    id: "gabrielle-essence",
    name: "Gabrielle Essence",
    brand: "chanel",
    image: "products4",
    price: 4680,
  },
  {
    id: "n19",
    name: "CHANEL N°19",
    brand: "chanel",
    image: "products5",
    price: 3980,
  },
  {
    id: "chanel-no5",
    name: "CHANEL N°5",
    brand: "chanel",
    image: "index4",
    price: 4980,
    description: chanelDescription,
  },
  {
    id: "coco-noir",
    name: "Coco Noir",
    brand: "chanel",
    image: "products7",
    price: 4380,
  },
  {
    id: "addict",
    name: "Dior Addict",
    brand: "dior",
    image: "products8",
    price: 3980,
  },
  {
    id: "gingembre",
    name: "Five O’clock Au Gingembre",
    brand: "serge-lutens",
    image: "index3",
    price: 4580,
  },
  {
    id: "wood-sage",
    name: "Wood Sage & Sea Salt",
    brand: "jo-malone",
    image: "products10",
    price: 3280,
  },
  {
    id: "chloe-signature",
    name: "Chloé Eau de Parfum",
    brand: "chloe",
    image: "products11",
    price: 3580,
  },
  {
    id: "miss-dior",
    name: "Miss Dior",
    brand: "dior",
    image: "products12",
    price: 4280,
  },
  {
    id: "gabrielle",
    name: "Gabrielle CHANEL",
    brand: "chanel",
    image: "index2",
    price: 4680,
  },
  {
    id: "body-wash",
    name: "Body Wash",
    brand: "curology",
    image: "index7",
    price: 1580,
  },
  {
    id: "apple-cider",
    name: "Apple Cider Vinegar Capsule",
    brand: "tonik",
    image: "index8",
    price: 1580,
    soldOut: true,
  },
  {
    id: "bottle-no5",
    name: "N°5 Eau de Parfum",
    brand: "chanel",
    image: "product1",
    price: 4980,
  },
  {
    id: "n5-leau",
    name: "N°5 L’Eau",
    brand: "chanel",
    image: "product2",
    price: 4580,
  },
  {
    id: "n5-beige",
    name: "N°5 Eau Première",
    brand: "chanel",
    image: "product3",
    price: 4580,
  },
] satisfies Product[];

export interface Product {
  id: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  original?: number;
  description?: string;
  soldOut?: boolean;
}

export const brandName = (id: string) =>
  brands.find(([key]) => key === id)?.[1] ??
  (
    { "serge-lutens": "Serge Lutens", tonik: "Tonik" } as Record<string, string>
  )[id] ??
  id;
export const catalog = new Map<string, Product>(
  products.map((product) => [product.id, product]),
);
export const money = (price: number) => `NT$${price.toLocaleString("en-US")}`;
export const productLink = (id: string) => `/products/${id}/`;
export const photo = (file: string) => `/images/${file}.webp`;
