import { getLocalStorage, setLocalStorage } from "./utils.mjs";
import { loadHeaderFooter } from "./utils.mjs";

loadHeaderFooter();

function renderCartContents() {
  const cartItems = getLocalStorage("so-cart");

  if (cartItems && cartItems.length > 0) {
    const htmlItems = cartItems.map((item) => cartItemTemplate(item));
    document.querySelector(".product-list").innerHTML = htmlItems.join("");

    //calculates the total with FinalPrice of each one
    const total = cartItems.reduce((sum, item) => sum + (item.FinalPrice * (item.quantity || 1)), 0);

    const cartFooter = document.querySelector(".cart-footer");
    console.log(total);
    document.querySelector(".cart-total").innerHTML =
      `Total: $${total.toFixed(2)}`;
    cartFooter.classList.remove("hide");
    document.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const change = this.classList.contains('plus') ? 1 : -1;
        updateQuantity(this.dataset.id, change);
      });
    });
  } else {
    //in case the cart is empty
    document.querySelector(".product-list").innerHTML = "";
    document.querySelector(".cart-footer").classList.add("hide");
  }
}

function cartItemTemplate(item) {
  const imgSrc = item.Images?.PrimaryMedium || item.Images?.PrimarySmall || item.Image;
  const newItem = `<li class="cart-card divider">
  <a href="#" class="cart-card__image">
    <img
      src="${imgSrc}"
      alt="${item.Name}"
    />
  </a>
  <a href="#">
    <h2 class="card__name">${item.Name}</h2>
  </a>
  <p class="cart-card__color">${item.Colors[0].ColorName}</p>
  <div class="quantity-controls">
    <button class="qty-btn plus" data-id="${item.Id}">+</button>
    <span class="cart-card__quantity">${item.quantity}</span>
    <button class="qty-btn minus" data-id="${item.Id}">-</button>
  </div>
  <p class="cart-card__price">$${item.FinalPrice}</p>
</li>`;

  return newItem;
}

renderCartContents();

function countItems() {
  const items = JSON.parse(localStorage.getItem("so-cart")) || [];
  const countItems = items.length;

  if (countItems != 0) {
    document.querySelector("#itemsCount").innerHTML = `Quantity: ${countItems}`;
  } else {
    document.querySelector("#itemsCount").innerHTML = `Quantity: 0`;
  }
}

countItems();

function updateQuantity(productId, change) {
  let cartItems = getLocalStorage("so-cart") || [];
  const item = cartItems.find(item => item.Id === productId);
  
  if (item) {
    item.quantity = (item.quantity || 1) + change;
    if (item.quantity <= 0) {
      cartItems = cartItems.filter(item => item.Id !== productId);
    }
    setLocalStorage("so-cart", cartItems);
    renderCartContents();
    countItems();
  }
}
