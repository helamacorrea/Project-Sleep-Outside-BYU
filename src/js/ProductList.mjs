import { renderListWithTemplate } from "./utils.mjs";

function productCardTemplate(product) {
  return `<li class="product-card">
    <a href="/product_pages/index.html?product=${product.Id}">
      <img src="${product.Images?.PrimaryMedium || product.Image}" alt="Image of ${product.Name}">
      <h3 class="card__brand">${product.Brand.Name}</h3>
      <h2 class="card__name">${product.NameWithoutBrand}</h2>
      <p class="product-card__price">$${product.ListPrice}</p>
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
        console.log("Data loaded:", data);

        // // Se data tiver a propriedade Result, usa ela; senão usa data diretamente
        // const list = Array.isArray(data) ? data : data.Result;

        //  console.log("List loaded:", list);

        // // Only show the products that have detail pages
        // const displayProducts = list.slice(0, 6);

        this.renderList(data);
    }

    renderList(list) {
        renderListWithTemplate(productCardTemplate, this.listElement, list, "afterbegin", true);
    }
}