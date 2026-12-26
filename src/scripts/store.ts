import { catalog } from "../data/catalog";

type Cart = Record<string, number>;
export interface Order {
  id: string;
  date: string;
  items: { name: string; quantity: number; unitPrice: number }[];
  total: number;
}
const initialCart: Cart = {
  "poppy-and-barley": 1,
  "chanel-no5": 1,
  "body-wash": 1,
};

export function read<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(`dperfume:${key}`);
    return value === null ? fallback : (JSON.parse(value) as T);
  } catch {
    return fallback;
  }
}

export function write<T>(key: string, value: T) {
  localStorage.setItem(`dperfume:${key}`, JSON.stringify(value));
  document.dispatchEvent(new CustomEvent(`dperfume:${key}`));
}

export const commerce = () =>
  read<{ cart: Cart; orders: Order[] }>("commerce", {
    cart: initialCart,
    orders: [],
  });
export const cart = () =>
  Object.fromEntries(
    Object.entries(commerce().cart).filter(([id]) => catalog.has(id)),
  );
export const wishlist = (): string[] => read("wishlist", []);

export function setQuantity(id: string, quantity: number) {
  if (!Number.isFinite(quantity)) return;
  const items = cart();
  if (quantity <= 0) delete items[id];
  else if (catalog.has(id) && !catalog.get(id)?.soldOut)
    items[id] = Math.min(99, Math.floor(quantity));
  write("commerce", { ...commerce(), cart: items });
}

export function toggleWishlist(id: string) {
  if (!catalog.has(id)) return false;
  const items = wishlist();
  const exists = items.includes(id);
  write(
    "wishlist",
    exists ? items.filter((item) => item !== id) : [...items, id],
  );
  return !exists;
}
