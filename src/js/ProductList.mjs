import { renderListWithTemplate } from "./utils.mjs";

function productCardTemplate(product) {
  return `
  <li class="product-card">
      <a href="../product_pages/index.html?product=${product.Id}">
      <img src="${product.Image.PrimaryMedium}" alt="Image of ${product.Name}">
      <h3 class="card__brand">${product.Brand.Name}</h3>
      <h2 class="card__name">${product.NameWithoutBrand}</h2>
      <p class="product-card__price">$${product.ListPrice}</p>
    </a>
  </li>
  `;
}

    export default class ProductList {
        constructor(category, dataSource, listElement) {
            this.category = category;
            this.dataSource = dataSource;
            this.listElement = listElement;
        }

        async init() {
          const list = await
            this.dataSource.getData(this.category);
            
          console.log(list);

          this.renderList(list);
        }
            // Only show the products that have detail pages
          //document.querySelector(".title").textContent = this.category;
          //const displayProducts = list.slice(0, 6);


      

        renderList(list) {
          // const htmlStrings = list.map(productCardTemplate);
            // this.listElement.insertAdjacentHTML('afterbegin', htmlStrings.join(''));

            // apply using new fuction instead of code above
          renderListWithTemplate(productCardTemplate, this.listElement, list );
          
        }
}