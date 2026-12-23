// Each category follows the order of its button in the menu.
const categories = [
  [
    ["Espresso", "2.85", "Un shot", "Single shot"],
    ["Americano", "3.45", "8 oz"],
    ["Cappuccino", "3.95", "8 oz"],
    ["Latte", "3.60", "8 oz"],
    ["Pistacchino", "5.50", "8 oz"],
    ["Café Geisha", "10.00", "Café panameño", "Panamanian coffee"],
  ],
  [
    ["Avocado Toast", "12.00", "Masa madre, aguacate, huevo, tomate y cebolla encurtida.", "Sourdough, avocado, egg, tomato and pickled onion."],
    ["French Toast", "9.00", "Tostadas francesas con frutas y mermelada de temporada.", "French toast with fruit and seasonal jam."],
    ["Açaí Bowl", "8.50", "Açaí con cuatro toppings a tu elección.", "Açaí with four toppings of your choice."],
    ["Omelette", "8.00", "Vegetales y tostadas de brioche o masa madre.", "Vegetables with brioche or sourdough toast."],
    ["Waffles", "9.50", "Con huevos revueltos y miel de maple.", "Served with scrambled eggs and maple syrup."],
    ["Pastelitos", "1.50", "Pastelitos colonenses de pollo, carne o plantintá.", "Colón-style pastries with chicken, beef or plantain."],
  ],
  [
    ["One Love Bowl", "10.00", "Pollo, arroz con cilantro y limón, frijoles, maíz, guacamole y pico de gallo.", "Chicken, cilantro lime rice, beans, corn, guacamole and pico de gallo."],
    ["Grilled Cheese", "8.00", "Brioche con mozzarella, queso crema y cheddar.", "Brioche with mozzarella, cream cheese and cheddar."],
    ["Chicken Pesto Wrap", "9.50", "Pollo a la plancha, lechuga romana y pesto de la casa. Con papas fritas.", "Grilled chicken, romaine and house pesto. Served with fries."],
    ["Tomato Basil Soup", "5.00", "Crema de tomate rostizado con ajo y albahaca.", "Roasted tomato soup with garlic, basil and cream."],
    ["Ciabatta Malibú", "11.50", "Salami, mozzarella, cebolla caramelizada, vegetales y alioli. Con papas fritas.", "Salami, mozzarella, caramelized onion, vegetables and aioli. Served with fries."],
    ["Pasta Pesto", "12.00", "Penne sin gluten con pesto, tomates cherry, feta y parmesano.", "Gluten-free penne with pesto, cherry tomatoes, feta and Parmesan."],
  ],
  [
    ["Iced Latte", "4.50", "Café con leche sobre hielo.", "Espresso with milk over ice."],
    ["Ocean Iced Matcha", "6.50", "Matcha frío de la casa.", "House iced matcha."],
    ["Strawberry Matcha", "7.00", "Matcha con fresa.", "Matcha with strawberry."],
    ["Iced Chai Latte", "5.00", "Chai con leche y hielo.", "Chai with milk over ice."],
    ["Cold Americano", "4.00", "Americano frío.", "Iced Americano."],
    ["Caribbean Iced Tea", "6.50", "Té frío estilo caribeño.", "Caribbean-style iced tea."],
  ],
];

const filters = document.querySelectorAll(".filters button");
const list = document.querySelector("#items");
let category = 0;
let language = "es";

function renderMenu(index) {
  category = index;
  filters.forEach((button, i) => button.setAttribute("aria-pressed", i === index));
  list.replaceChildren(...categories[index].map(([name, price, es, en]) => {
    const item = document.createElement("li");
    const row = document.createElement("div");
    const title = document.createElement("strong");
    const amount = document.createElement("span");
    const description = document.createElement("p");
    title.textContent = name;
    amount.textContent = "$" + price;
    description.textContent = language === "en" && en ? en : es;
    row.append(title, amount);
    item.append(row, description);
    return item;
  }));
}
filters.forEach((button, index) => button.addEventListener("click", () => renderMenu(index)));

const translations = [];
for (const [selector, property, key] of [
  ["[data-en]", "textContent", "en"],
  ["[data-alt]", "alt", "alt"],
  ["[data-label]", "ariaLabel", "label"],
]) {
  for (const element of document.querySelectorAll(selector)) {
    translations.push({ element, property, es: element[property], en: element.dataset[key] });
  }
}
const pdf = document.querySelector("#full-menu");
const menus = {
  es: pdf.href,
  en: "https://drive.google.com/file/d/1iwhCBRejRqYoA6yofraClyKsDxyy9DV4/view?usp=drive_link",
};
const languages = document.querySelectorAll(".languages button");
function switchLanguage(lang) {
  language = lang;
  document.documentElement.lang = lang;
  languages.forEach(button => button.setAttribute("aria-pressed", button.lang === lang));
  for (const translation of translations) {
    translation.element[translation.property] = translation[lang];
  }
  document.title = "One Love Coffee N’ Bistro | " + (lang === "es" ? "Ciudad de Panamá" : "Panama City");
  pdf.href = menus[lang];
  document.querySelector("#slide-caption").textContent = "";
  renderMenu(category);
}
languages.forEach(button => button.addEventListener("click", () => switchLanguage(button.lang)));
renderMenu(0);

const photos = document.querySelectorAll(".slides img");
const hero = document.querySelector(".hero");
const [prev, next] = document.querySelectorAll(".controls button");
let current = 0;
function moveSlide(direction) {
  photos[current].classList.remove("current");
  photos[current].setAttribute("aria-hidden", "true");
  current = (current + direction + photos.length) % photos.length;
  photos[current].classList.add("current");
  photos[current].removeAttribute("aria-hidden");
  document.querySelector("#number").textContent = String(current + 1).padStart(2, "0");
  document.querySelector(".track").style.setProperty("--slide", (current * 100) + "%");
  document.querySelector("#slide-caption").textContent = photos[current].alt;
}
prev.addEventListener("click", () => moveSlide(-1));
next.addEventListener("click", () => moveSlide(1));
hero.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") moveSlide(-1);
  if (event.key === "ArrowRight") moveSlide(1);
});
let start;
hero.addEventListener("touchstart", event => {
  start = event.touches.length === 1 ? event.touches[0] : null;
}, {passive: true});
hero.addEventListener("touchend", event => {
  if (!start) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - start.clientX;
  if (Math.abs(dx) > Math.max(50, Math.abs(end.clientY - start.clientY) * 2)) {
    moveSlide(dx < 0 ? 1 : -1);
  }
}, {passive: true});

const nav = document.querySelector("#nav");
const toggle = document.querySelector("#toggle");
function setNav(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
  if (open) nav.querySelector("a").focus();
}
toggle.addEventListener("click", () => setNav(!nav.classList.contains("open")));
document.addEventListener("click", event => {
  if (!toggle.contains(event.target)) setNav(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setNav(false);
    toggle.focus();
  }
});
document.addEventListener("focusin", event => {
  if (!nav.contains(event.target) && !toggle.contains(event.target)) setNav(false);
});
const header = document.querySelector("header");
const links = [...nav.querySelectorAll("a")];
const sections = links.map(link => document.querySelector(link.hash));
function updateNav() {
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const active = atBottom ? sections.length - 1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top <= header.offsetHeight + 40);
  links.forEach((link, i) => {
    if (i === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", updateNav, {passive: true});
window.addEventListener("resize", updateNav);
updateNav();
