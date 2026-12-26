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
    id: "nectarine-blossom",
    name: "Nectarine Blossom & Honey",
    brand: "jo-malone",
    image: "products1",
    price: 1380,
    original: 1580,
    description:
      "Jo Malone 古龍水，以油桃花與蜂蜜命名，方正的玻璃瓶搭配銀色瓶蓋。",
  },
  {
    id: "poppy-and-barley",
    name: "Poppy & Barley",
    brand: "jo-malone",
    image: "index6",
    price: 1380,
    original: 1580,
    description: "Jo Malone 古龍水，以罌粟花與大麥命名，細長瓶身搭配銀色瓶蓋。",
  },
  {
    id: "chance",
    name: "Chance",
    brand: "chanel",
    image: "products3",
    price: 3680,
    description: "CHANEL 香水，圓形玻璃瓶透出淡金色香水。",
  },
  {
    id: "linterdit",
    name: "L’Interdit",
    brand: "givenchy",
    image: "products4",
    price: 4680,
    description: "Givenchy 香水，透明玻璃瓶盛裝淺粉色香水。",
  },
  {
    id: "seoul",
    name: "Seoul",
    brand: "zara",
    image: "products5",
    price: 1280,
    description: "ZARA 香水，以首爾為名，淡藍色方瓶搭配黑色瓶蓋。",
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
    description: "CHANEL 香水，黑色瓶身搭配金框標籤。",
  },
  {
    id: "addict",
    name: "Dior Addict",
    brand: "dior",
    image: "products8",
    price: 3980,
    description: "Dior 香水，直立方瓶搭配黑色瓶蓋。",
  },
  {
    id: "gingembre",
    name: "Five O’clock Au Gingembre",
    brand: "serge-lutens",
    image: "index3",
    price: 4580,
    description: "Serge Lutens 香水，以生薑、肉桂與木質調帶出溫暖微辛的氣息。",
  },
  {
    id: "oolang-infini",
    name: "Oolang Infini",
    brand: "atelier-cologne",
    image: "products10",
    price: 3280,
    description: "Atelier Cologne 香水，透明玻璃瓶搭配銀色瓶蓋。",
  },
  {
    id: "chloe-signature",
    name: "Chloé Eau de Parfum",
    brand: "chloe",
    image: "products11",
    price: 3580,
    description: "Chloé 香水，簡潔的白色瓶身。",
  },
  {
    id: "miss-dior",
    name: "Miss Dior",
    brand: "dior",
    image: "products12",
    price: 4280,
    description: "Dior 香水，透明方瓶盛裝淡金色香水。",
  },
  {
    id: "gabrielle",
    name: "Gabrielle CHANEL",
    brand: "chanel",
    image: "index2",
    price: 4680,
    description: "CHANEL 香水，結合茉莉、依蘭依蘭、橙花與格拉斯晚香玉的花香。",
  },
  {
    id: "body-wash",
    name: "Body Wash",
    brand: "curology",
    image: "index7",
    price: 1580,
    description: "Curology 身體清潔用品，簡潔的白色直筒瓶身。",
  },
  {
    id: "apple-cider",
    name: "Apple Cider Vinegar Capsule",
    brand: "tonik",
    image: "index8",
    price: 1580,
    soldOut: true,
    description: "Tonik 蘋果醋膠囊，白色方瓶包裝。",
  },
  {
    id: "bottle-no5",
    name: "N°5 Eau de Parfum",
    brand: "chanel",
    image: "product1",
    price: 4980,
    description: "CHANEL N°5 淡香精，透明方瓶搭配白色標籤。",
  },
  {
    id: "n5-leau",
    name: "N°5 L’Eau",
    brand: "chanel",
    image: "product2",
    price: 4580,
    description: "CHANEL N°5 淡香水，透明方瓶附白色外盒。",
  },
  {
    id: "n5-beige",
    name: "N°5 Eau Première",
    brand: "chanel",
    image: "product3",
    price: 4580,
    description: "CHANEL N°5 Eau Première 香水，修長的透明瓶身。",
  },
] satisfies Product[];

export interface Product {
  id: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  original?: number;
  description: string;
  soldOut?: boolean;
}

export const brandName = (id: string) =>
  brands.find(([key]) => key === id)?.[1] ??
  (
    {
      "atelier-cologne": "Atelier Cologne",
      givenchy: "Givenchy",
      "serge-lutens": "Serge Lutens",
      tonik: "Tonik",
    } as Record<string, string>
  )[id] ??
  id;
export const catalog = new Map<string, Product>(
  products.map((product) => [product.id, product]),
);
export const money = (price: number) => `NT$${price.toLocaleString("en-US")}`;
export const productLink = (id: string) => `/products/${id}/`;
export const photo = (file: string) => `/images/${file}.webp`;
