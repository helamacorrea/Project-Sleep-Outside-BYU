import ProductData from "./ProductData.mjs";
import ProductList from "./ProductList.mjs";
import { loadHeaderFooter } from "./utils.mjs";

async function init() {
  await loadHeaderFooter();
  countElements();
  await initHomeProductList();
}

async function initHomeProductList() {
  const listElement = document.querySelector(".featured-products");
  if (!listElement) {
    return;
  }

  const dataSource = new ProductData();
  const productList = new ProductList("tents", dataSource, listElement);
  await productList.init();
}

function countElements() {
  const items = JSON.parse(localStorage.getItem("so-cart")) || [];
  const cartElement = document.querySelector("#cart-count");

  if (cartElement) {
    cartElement.innerHTML = `Qty: ${items.length}`;
  }
}

init();
