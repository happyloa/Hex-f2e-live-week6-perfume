import { cart, read, setQuantity, toggleWishlist, wishlist } from "./store";

const menu = document.querySelector<HTMLElement>("#mobile-menu");
const menuButton = document.querySelector<HTMLButtonElement>(
  '[aria-controls="mobile-menu"]',
);
const pageContent = document.querySelectorAll<HTMLElement>("main, footer");
const feedback = document.querySelector<HTMLDialogElement>("#shop-feedback");

// 鎖住捲動時補回捲軸寬度，避免版面位移。
function reserveScrollbar() {
  const root = document.documentElement;
  const width = innerWidth - root.clientWidth;
  root.style.setProperty("--scrollbar-width", `${width}px`);
  // 關閉時若捲軸要重新判斷，頁面會先以較寬的版面計算高度，停在頁尾時就會往上跳。
  root.style.overflowY = width ? "scroll" : "";
}

// 按下與放開都在背景上才關閉，從內容拖曳到背景不算。
function onBackdropClick(element: HTMLElement | null, close: () => void) {
  let pressed = false;
  element?.addEventListener("pointerdown", (event) => {
    pressed = event.target === element;
  });
  element?.addEventListener("click", (event) => {
    if (pressed && event.target === element && !event.defaultPrevented) close();
  });
}

function setMenu(open: boolean) {
  if (!menuButton || !menu) return;
  if (open) reserveScrollbar();
  menu.hidden = !open;
  pageContent.forEach((element) => {
    element.inert = open;
  });
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
}

menuButton?.addEventListener("click", () => setMenu(Boolean(menu?.hidden)));
menu?.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest("a"))
    setMenu(false);
});
// 選單的 ::before 是透明背景層，點擊時 target 為選單本身。
onBackdropClick(menu, () => {
  setMenu(false);
  menuButton?.focus({ preventScroll: true });
});
// 矮視窗的選單可以捲動，Firefox 不會把只露出一部分的連結捲到完整位置。
menu?.addEventListener("focusin", ({ target }) => {
  if (target instanceof Element) target.scrollIntoView({ block: "nearest" });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu && !menu.hidden) {
    setMenu(false);
    menuButton?.focus({ preventScroll: true });
  }
});
matchMedia("(min-width: 57.5rem)").addEventListener("change", () =>
  setMenu(false),
);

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

let feedbackOpenedAt = 0;

function openFeedback(message: string) {
  const title = feedback?.querySelector("[data-feedback-title]");
  if (!feedback || !title) return;
  title.textContent = message;
  if (feedback.open) return;
  reserveScrollbar();
  feedback.showModal();
  feedbackOpenedAt = performance.now();
}

// 連按兩下時，第二下會落在剛打開的彈窗上，不算關閉。觸控的 detail 不一定累計，因此也比對時間。
feedback?.addEventListener("click", (event) => {
  if (event.detail > 1 || event.timeStamp - feedbackOpenedAt < 300)
    event.preventDefault();
});

onBackdropClick(feedback, () => feedback?.close());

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
