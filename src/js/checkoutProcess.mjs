import { getLocalStorage } from "./utils.mjs";

export default class CheckoutProcess {
  constructor(key, outputSelector) {
    this.key = key;
    this.outputSelector = outputSelector;
    this.list = [];
    this.itemTotal = 0;
    this.shipping = 0;
    this.tax = 0;
    this.orderTotal = 0;
  }

  init() {
    this.list = getLocalStorage(this.key) || [];
    this.calculateItemSubTotal();
  }

  calculateItemSubTotal() {
    // Calculate the subtotal
    this.itemTotal = this.list.reduce((total, item) => {
      return total + item.FinalPrice;
    }, 0);

    // Display subtotal
    const subtotal = document.querySelector(
      `${this.outputSelector} #subtotal`
    );

    if (subtotal) {
      subtotal.innerText = `$${this.itemTotal.toFixed(2)}`;
    }

    // Display number of items
    const itemCount = document.querySelector(
      `${this.outputSelector} #itemCount`
    );

    if (itemCount) {
      itemCount.innerText = this.list.length;
    }
  }

  calculateOrderTotal() {
    // 6% tax
    this.tax = this.itemTotal * 0.06;

    // $10 first item + $2 each additional item
    if (this.list.length > 0) {
      this.shipping = 10 + (this.list.length - 1) * 2;
    } else {
      this.shipping = 0;
    }

    // Order total
    this.orderTotal = this.itemTotal + this.tax + this.shipping;

    this.displayOrderTotals();
  }

  displayOrderTotals() {
    document.querySelector(
      `${this.outputSelector} #subtotal`
    ).innerText = `$${this.itemTotal.toFixed(2)}`;

    document.querySelector(
      `${this.outputSelector} #tax`
    ).innerText = `$${this.tax.toFixed(2)}`;

    document.querySelector(
      `${this.outputSelector} #shipping`
    ).innerText = `$${this.shipping.toFixed(2)}`;

    document.querySelector(
      `${this.outputSelector} #orderTotal`
    ).innerText = `$${this.orderTotal.toFixed(2)}`;
  }
}