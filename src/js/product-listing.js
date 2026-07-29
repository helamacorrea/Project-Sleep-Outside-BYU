import ProductData from "./ProductData.mjs";
import ProductList from "./ProductList.mjs";
import { loadHeaderFooter, getParam } from "./utils.mjs";

loadHeaderFooter();

const category = getParam("category") || "tents";

const formattedCategory = category
  .split("-")
  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");

const titleElement = document.querySelector(".title");
if (titleElement) {
  titleElement.textContent = formattedCategory;
}

document.title = `Sleep Outside | ${formattedCategory}`;

const dataSource = new ProductData();
const listElement = document.querySelector(".product-list");
const productList = new ProductList(category, dataSource, listElement);

productList.init();

function countElements() {
  const items = JSON.parse(localStorage.getItem("so-cart")) || [];
  const cartElement = document.querySelector("#cart-count");

  if (!cartElement) {
    return;
  }

  cartElement.innerHTML = `Qty: ${items.length}`;
}

countElements();
