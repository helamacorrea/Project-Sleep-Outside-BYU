import { getLocalStorage, setLocalStorage } from "./utils.mjs";

export default class ProductDetails {

  constructor(productId, dataSource) {
    this.productId = productId;
    this.product = {};
    this.dataSource = dataSource;
  }

  async init() {
    // use the datasource to get the details for the current product. findProductById will return a promise! use await or .then() to process it
    this.product = await this.dataSource.findProductById(this.productId);
    // the product details are needed before rendering the HTML
    this.renderProductDetails();
    // once the HTML is rendered, add a listener to the Add to Cart button
    // Notice the .bind(this). This callback will not work if the bind(this) is missing. Review the readings from this week on 'this' to understand why.
    document
      .getElementById('addToCart')
      .addEventListener('click', this.addProductToCart.bind(this));

    document
      .getElementById("saveComment")
      .addEventListener("click", this.saveComment.bind(this));

    this.loadComments();
  }

  addProductToCart() {
    let cartItems = getLocalStorage("so-cart") || [];
    const existingItem = cartItems.find(item => item.Id === this.product.Id);
    
    if (existingItem) {
      existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
      this.product.quantity = 1;
      cartItems.push(this.product);
    }
    
    setLocalStorage("so-cart", cartItems);
  }

  renderProductDetails() {
    productDetailsTemplate(this.product);
  }



  saveComment() {
    const textarea = document.getElementById("commentInput");
    const text = textarea.value.trim();

    if (!text) return;

    const key = `comments-${this.productId}`;

    const comments = getLocalStorage(key) || [];

    comments.push({
      text,
      date: new Date().toLocaleString()
    });

    setLocalStorage(key, comments);

    textarea.value = "";

    this.loadComments();
  }

  loadComments() {
    const key = `comments-${this.productId}`;
    const comments = getLocalStorage(key) || [];

    const container = document.getElementById("commentsList");

    if (comments.length === 0) {
      container.innerHTML = "<p>No comments yet.</p>";
      return;
    }

    container.innerHTML = comments
      .map(
        comment => `
          <div class="comment">
            <p>${comment.text}</p>
            <small>${comment.date}</small>
          </div>
        `
      )
      .join("");
  }


}

function productDetailsTemplate(product) {
  document.querySelector('h2').textContent = product.Brand.Name;
  document.querySelector('h3').textContent = product.NameWithoutBrand;

  const productImage = document.getElementById('productImage');
  productImage.src = product.Images?.PrimaryLarge || product.Image;
  productImage.alt = product.NameWithoutBrand;

  document.getElementById('productPrice').textContent = product.FinalPrice;
  document.getElementById('productColor').textContent = product.Colors[0].ColorName;
  document.getElementById('productDesc').innerHTML = product.DescriptionHtmlSimple;

  document.getElementById('addToCart').dataset.id = product.Id;
}
