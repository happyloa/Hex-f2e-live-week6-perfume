import { cart, read, setQuantity, toggleWishlist, wishlist } from "./store";

const menu = document.querySelector<HTMLElement>("#mobile-menu");
const menuButton = document.querySelector<HTMLButtonElement>(
  '[aria-controls="mobile-menu"]',
);

function setMenu(open: boolean) {
  if (!menuButton || !menu) return;
  menu.hidden = !open;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
}

menuButton?.addEventListener("click", () => setMenu(menu?.hidden ?? true));
menu?.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest("a"))
    setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu && !menu.hidden) {
    setMenu(false);
    menuButton?.focus();
  }
});
document.addEventListener("pointerdown", (event) => {
  const target = event.target;
  if (
    target instanceof Node &&
    menu &&
    !menu.hidden &&
    !menu.contains(target) &&
    !menuButton?.contains(target)
  )
    setMenu(false);
});

function refreshHeader() {
  const count = Object.values(cart()).reduce(
    (total, quantity) => total + quantity,
    0,
  );
  document.querySelectorAll("[data-cart-count]").forEach((element) => {
    element.textContent = String(count);
  });
  document.querySelectorAll("[data-account]").forEach((link) => {
    if (!read("session", "") && link.getAttribute("href") !== "/account/")
      return;
    link.setAttribute("href", "/account/");
    const label = link.querySelector("[data-account-label]");
    if (label) label.textContent = "Mypage";
  });
}

function refreshWishlist() {
  const saved = wishlist();
  document
    .querySelectorAll<HTMLButtonElement>("[data-wishlist]")
    .forEach((button) => {
      const selected = saved.includes(button.dataset.wishlist ?? "");
      button.setAttribute("aria-pressed", String(selected));
      const label = button.querySelector("[data-wishlist-label]");
      if (label) label.textContent = selected ? "移除我的收藏" : "加入我的收藏";
      if (button.hasAttribute("aria-label")) {
        button.setAttribute(
          "aria-label",
          `${selected ? "移除收藏" : "加入收藏"}：${button.dataset.productName}`,
        );
      }
    });
}

function openFeedback(message: string) {
  const dialog = document.querySelector<HTMLDialogElement>("#shop-feedback");
  const title = dialog?.querySelector("[data-feedback-title]");
  if (!dialog || !title) return;
  title.textContent = message;
  if (!dialog.open) dialog.showModal();
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest<HTMLButtonElement>(
    "button[data-wishlist], button[data-add]",
  );
  if (!button) return;
  try {
    if (button.dataset.wishlist) {
      if (toggleWishlist(button.dataset.wishlist))
        openFeedback("已加入我的收藏");
    } else if (button.dataset.add) {
      const id = button.dataset.add;
      const select = button
        .closest("[data-quantity-group]")
        ?.querySelector("select");
      setQuantity(id, (cart()[id] ?? 0) + Number(select?.value ?? 1));
      openFeedback("已加入購物車");
    }
  } catch {
    openFeedback("無法儲存，請再試一次");
  }
});

document.addEventListener("dperfume:commerce", refreshHeader);
document.addEventListener("dperfume:wishlist", refreshWishlist);
window.addEventListener("storage", () => {
  refreshHeader();
  refreshWishlist();
});
refreshHeader();
refreshWishlist();

if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const items = [...document.querySelectorAll("[data-reveal]")].filter(
    (item) => item.getBoundingClientRect().top >= innerHeight,
  );
  if (items.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.classList.add("is-visible");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -4% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((item) => {
      if (items.includes(item)) observer.observe(item);
      else item.classList.add("is-visible");
    });
    document.documentElement.classList.add("js-reveal");
  }
}
