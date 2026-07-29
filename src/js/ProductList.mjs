import { renderListWithTemplate } from "./utils.mjs";

function normalizeImagePath(imagePath) {
  if (!imagePath) {
    return "";
  }

  if (imagePath.startsWith("../images/")) {
    return imagePath.replace("../images/", "/images/");
  }

  if (imagePath.startsWith("./images/")) {
    return imagePath.replace("./images/", "/images/");
  }

  return imagePath;
}

function productCardTemplate(product) {
  const imageSrc = normalizeImagePath(product.Images?.PrimaryMedium || product.Image);
  const brandName = product.Brand?.Name || "";

  return `<li class="product-card">
    <a href="/product_pages/index.html?product=${product.Id}">
      <img src="${imageSrc}" alt="Image of ${product.Name}">
      <h3 class="card__brand">${brandName}</h3>
      <h2 class="card__name">${product.NameWithoutBrand}</h2>
      <p class="product-card__price">$${product.FinalPrice || product.ListPrice}</p>
    </a>
  </li>`;
}

export default class ProductList {
  constructor(category, dataSource, listElement) {
    this.category = category;
    this.dataSource = dataSource;
    this.listElement = listElement;
  }

  async init() {
    const data = await this.dataSource.getData(this.category);
    this.renderList(data);
  }

  renderList(list) {
    renderListWithTemplate(productCardTemplate, this.listElement, list, "afterbegin", true);
  }
}