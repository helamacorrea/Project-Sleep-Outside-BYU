import ProductData from "./ProductData.mjs";
import ProductList from "./ProductList.mjs";
import { loadHeaderFooter, getParam } from "./utils.mjs";

// CALLING THE LOAD HEADER AND FOOTER TO INDEX.HTML
loadHeaderFooter();

const category = getParam('category');

if (category) {
    const formattedCategory = category
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");   
        
    const titleElement = document.querySelector(".title");
    if (titleElement) {
        titleElement.textContent = formattedCategory;
    }    

    document.title = `Sleep Outside | ${formattedCategory}`;
}

const dataSource = new ProductData();
const listElement = document.querySelector(".product-list");
const productList = new ProductList(category, dataSource, listElement);

productList.init();

// COUNTING ITEMS IN CART

function countElements() {
  const items = JSON.parse(localStorage.getItem("so-cart")) || [];
  const countItems = items.length;

  if (countItems != 0) {
    document.querySelector("#cart-count").innerHTML = `Qty: ${countItems}`;
  } else {
    document.querySelector("#cart-count").innerHTML = `Qty: 0`;
  }
}

countElements();
