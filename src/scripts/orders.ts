import { cart, commerce, write, type Order } from "./store";
import { catalog, money } from "../data/catalog";

export function currentOrderItems() {
  return Object.entries(cart()).flatMap(([id, quantity]) => {
    const product = catalog.get(id);
    return product && !product.soldOut && quantity > 0
      ? [{ name: product.name, quantity, unitPrice: product.price }]
      : [];
  });
}

export const totalFor = (items: Order["items"]) =>
  items.reduce((total, item) => total + item.quantity * item.unitPrice, 0);

export function itemRow({ name, quantity, unitPrice }: Order["items"][number]) {
  const row = document.createElement("li");
  const label = document.createElement("span");
  const price = document.createElement("span");
  row.className = "flex justify-between gap-4";
  label.textContent = `${name} × ${quantity}`;
  price.textContent = money(quantity * unitPrice);
  row.append(label, price);
  return row;
}

export function savedOrders() {
  return commerce().orders;
}

export function placeOrder() {
  const items = currentOrderItems();
  if (!items.length) return false;
  const date = new Date();
  const order = {
    id: `DP-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    date: date.toISOString(),
    items,
    total: totalFor(items),
  };
  write("commerce", { cart: {}, orders: [order, ...savedOrders()] });
  return true;
}
