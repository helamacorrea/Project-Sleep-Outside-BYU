console.log("product-listing.js loaded");

import ProductData from "./ProductData.mjs";
import ProductList from "./ProductList.mjs";
import { getParam, loadHeaderFooter } from "./utils.mjs";

loadHeaderFooter();

const category = getParam("category") || "tents";

document.querySelector("#category-title")

.textContent = `Top Products: ${category.replace(/-/g, " ")
    .replace(/\b\w/g, c => c.toUpperCase())
}`;

const dataSource = new ProductData();

const listElement = document.querySelector(".product-list");

const productList =
new ProductList(category,dataSource,listElement);

productList.init();

if (search) {
  heading.textContent = `Search Results: ${search}`;
  productList.init(search);
} else {
  heading.textContent = `Top Products: ${category}`;
  productList.init();
}