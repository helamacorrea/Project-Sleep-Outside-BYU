import ExternalServices from './ExternalServices.mjs';
import ProductList from './ProductList.mjs';
import { getParam } from './utils.mjs';

const category = getParam('category') || 'tents';
const dataSource = new ExternalServices(category);
const listElement = document.querySelector('.product-list');
const pageTitle = document.querySelector('.products h2');

const categoryLabel = category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

if (pageTitle) {
    pageTitle.textContent = `Top Products: ${categoryLabel}`;
}

const myList = new ProductList(category, dataSource, listElement);
myList.init();
