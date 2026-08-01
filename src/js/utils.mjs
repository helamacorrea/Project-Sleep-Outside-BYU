// wrapper for querySelector...returns matching element
export function qs(selector, parent = document) {
  return parent.querySelector(selector);
}
// or a more concise version if you are into that sort of thing:
// export const qs = (selector, parent = document) => parent.querySelector(selector);

// retrieve data from localstorage
export function getLocalStorage(key) {
  return JSON.parse(localStorage.getItem(key));
}
// save data to local storage
export function setLocalStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// helper to get parameter strings
export function getParam(param) {
  const queryString = window.location.search;
  const urlParams = new URLSearchParams(queryString);
  return urlParams.get(param);
}

// function to take a list of objects and a template and insert the objects as HTML into the DOM
export function renderListWithTemplate(
  templateFn,
  parentElement,
  list,
  position = 'afterbegin',
  clear = false
) {
  if (!parentElement || !Array.isArray(list) || typeof templateFn !== 'function') return;
  if (clear) {
    parentElement.innerHTML = '';
  }
  const htmlStrings = list.map(templateFn);
  parentElement.insertAdjacentHTML(position, htmlStrings.join(''));
}

// function to take an optional object and a template and insert the objects as HTML into the DOM
export function renderWithTemplate(template, parentElement, data, callback) {
  if (!parentElement) return;
  parentElement.insertAdjacentHTML('afterbegin', template);
  if (callback) {
    callback(data);
  }
}

async function loadTemplate(path) {
  const res = await fetch(path);
  const template = await res.text();
  return template;
}

// function to dynamically load the header and footer into a page
export async function loadHeaderFooter() {
  const headerTemplate = await loadTemplate('../partials/header.html');
  const headerElement = document.querySelector('#main-header');
  const footerTemplate = await loadTemplate('../partials/footer.html');
  const footerElement = document.querySelector('#main-footer');

  if (headerElement) {
    renderWithTemplate(headerTemplate, headerElement);
  }
  if (footerElement) {
    renderWithTemplate(footerTemplate, footerElement);
  }
}

// set a listener for both touchend and click
export function setClick(selector, callback) {
  const element = qs(selector);
  if (!element) return;

  element.addEventListener('touchend', (event) => {
    event.preventDefault();
    callback();
  });
  element.addEventListener('click', callback);
}

export function alertMessage(message, scroll = true) {
  const main = document.querySelector('main');
  if (!main) return;

  const alert = document.createElement('div');
  alert.classList.add('alert');
  alert.innerHTML = `
    <div class="alert__content">
      <span class="alert__message">${message}</span>
      <button type="button" class="alert__close" aria-label="Close alert">×</button>
    </div>
  `;

  alert.addEventListener('click', (e) => {
    if (e.target.closest('.alert__close')) {
      main.removeChild(alert);
    }
  });

  main.prepend(alert);

  if (scroll) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function removeAllAlerts() {
  const main = document.querySelector('main');
  if (!main) return;

  const alerts = main.querySelectorAll('.alert');
  alerts.forEach((alert) => main.removeChild(alert));
}
