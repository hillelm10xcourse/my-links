// Simple shopping bag. Items are saved in localStorage so they survive a page reload.

const STORAGE_KEY = "pantry-bag";

const bag = document.getElementById("bag");
const overlay = document.getElementById("overlay");
const countEl = document.getElementById("bag-count");
const itemsEl = document.getElementById("bag-items");
const emptyEl = document.getElementById("bag-empty");
const totalEl = document.getElementById("bag-total");
const msgEl = document.getElementById("bag-msg");

// Each item: { name, unit, price, art, qty }
let items = load();

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage unavailable: the bag still works until the page is closed.
  }
}

function money(n) {
  return "$" + n.toFixed(2);
}

function render() {
  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const total = items.reduce((sum, i) => sum + i.qty * i.price, 0);

  countEl.textContent = count;
  countEl.classList.toggle("has-items", count > 0);
  totalEl.textContent = money(total);
  emptyEl.hidden = items.length > 0;
  msgEl.textContent = "";

  itemsEl.innerHTML = "";
  items.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "bag-item";

    const art = document.createElement("span");
    art.className = "bag-art";
    // Use the product's picture from the page (emoji or drawing); fall back to the saved emoji.
    const card = [...document.querySelectorAll(".card")].find(
      (c) => c.querySelector("h3").textContent === item.name
    );
    const pic = card && card.querySelector(".art svg");
    if (pic) {
      art.append(pic.cloneNode(true));
    } else {
      art.textContent = item.art;
    }

    const info = document.createElement("div");
    info.className = "bag-info";
    const name = document.createElement("strong");
    name.textContent = item.name;
    const unit = document.createElement("small");
    unit.textContent = item.unit + " · " + money(item.price);
    info.append(name, unit);

    const qty = document.createElement("div");
    qty.className = "qty";
    qty.append(
      makeButton("−", "Remove one " + item.name, () => changeQty(index, -1)),
      Object.assign(document.createElement("span"), { textContent: item.qty }),
      makeButton("+", "Add one " + item.name, () => changeQty(index, 1))
    );

    const line = document.createElement("span");
    line.className = "bag-line";
    line.textContent = money(item.qty * item.price);

    li.append(art, info, qty, line);
    itemsEl.append(li);
  });
}

function makeButton(text, label, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = text;
  btn.setAttribute("aria-label", label);
  btn.addEventListener("click", onClick);
  return btn;
}

function changeQty(index, delta) {
  items[index].qty += delta;
  if (items[index].qty <= 0) items.splice(index, 1);
  save();
  // Search: show only products whose name matches, and hide empty sections.
const searchEl = document.getElementById("search");
const noResultsEl = document.getElementById("no-results");

searchEl.addEventListener("input", () => {
  const term = searchEl.value.trim().toLowerCase();
  let shown = 0;
  document.querySelectorAll("section").forEach((section) => {
    let inSection = 0;
    section.querySelectorAll(".card").forEach((card) => {
      const match = card.querySelector("h3").textContent.toLowerCase().includes(term);
      card.hidden = !match;
      if (match) inSection++;
    });
    section.hidden = inSection === 0;
    shown += inSection;
  });
  noResultsEl.hidden = shown > 0;
});

render();
}

function addFromCard(card) {
  const name = card.querySelector("h3").textContent;
  const existing = items.find((i) => i.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    items.push({
      name,
      unit: card.querySelector(".unit").textContent,
      price: parseFloat(card.querySelector(".price").textContent.replace("$", "")),
      art: card.querySelector(".art").textContent.trim() || "🛒",
      qty: 1,
    });
  }
  save();
  // Search: show only products whose name matches, and hide empty sections.
const searchEl = document.getElementById("search");
const noResultsEl = document.getElementById("no-results");

searchEl.addEventListener("input", () => {
  const term = searchEl.value.trim().toLowerCase();
  let shown = 0;
  document.querySelectorAll("section").forEach((section) => {
    let inSection = 0;
    section.querySelectorAll(".card").forEach((card) => {
      const match = card.querySelector("h3").textContent.toLowerCase().includes(term);
      card.hidden = !match;
      if (match) inSection++;
    });
    section.hidden = inSection === 0;
    shown += inSection;
  });
  noResultsEl.hidden = shown > 0;
});

render();
}

function openBag() {
  bag.hidden = false;
  overlay.hidden = false;
}

function closeBag() {
  bag.hidden = true;
  overlay.hidden = true;
}

document.querySelectorAll(".buy").forEach((btn) => {
  btn.addEventListener("click", () => {
    addFromCard(btn.closest(".card"));
    btn.textContent = "Added ✓";
    btn.classList.add("added");
    setTimeout(() => {
      btn.textContent = "Add to Bag";
      btn.classList.remove("added");
    }, 1000);
  });
});

document.querySelector(".bag-toggle").addEventListener("click", openBag);
document.querySelector(".bag-close").addEventListener("click", closeBag);
overlay.addEventListener("click", closeBag);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeBag();
});

document.getElementById("checkout").addEventListener("click", () => {
  msgEl.textContent = items.length
    ? "This is a demo store, so checkout isn't available."
    : "Add something to your bag first.";
});

// Search: show only products whose name matches, and hide empty sections.
const searchEl = document.getElementById("search");
const noResultsEl = document.getElementById("no-results");

searchEl.addEventListener("input", () => {
  const term = searchEl.value.trim().toLowerCase();
  let shown = 0;
  document.querySelectorAll("section").forEach((section) => {
    let inSection = 0;
    section.querySelectorAll(".card").forEach((card) => {
      const match = card.querySelector("h3").textContent.toLowerCase().includes(term);
      card.hidden = !match;
      if (match) inSection++;
    });
    section.hidden = inSection === 0;
    shown += inSection;
  });
  noResultsEl.hidden = shown > 0;
});

render();
