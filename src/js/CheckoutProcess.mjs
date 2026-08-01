import { alertMessage, getLocalStorage } from './utils.mjs';
import ExternalServices from './ExternalServices.mjs';

export default class CheckoutProcess {
    constructor(key, outputSelector, formSelector) {
        this.key = key;
        this.outputSelector = outputSelector;
        this.formSelector = formSelector;
        this.list = [];
        this.itemTotal = 0;
        this.shipping = 0;
        this.tax = 0;
        this.orderTotal = 0;
        this.externalServices = new ExternalServices();
    }

    init() {
        this.list = getLocalStorage(this.key) || [];
        this.calculateItemSubTotal();

        const form = document.querySelector(this.formSelector);
        if (!form) return;

        form.addEventListener('submit', (event) => this.handleSubmit(event));

        const zipInput = form.querySelector('[name="zip"]');
        if (zipInput) {
            zipInput.addEventListener('blur', () => {
                if (zipInput.value.trim()) {
                    this.calculateOrderTotal();
                }
            });
        }
    }

    calculateItemSubTotal() {
        this.itemTotal = this.list.reduce((sum, item) => {
            const price = Number(item.FinalPrice ?? item.price ?? 0);
            return sum + price;
        }, 0);

        const itemCount = this.list.length;
        const subtotal = document.querySelector(`${this.outputSelector} #subtotal`);
        const itemCountEl = document.querySelector(`${this.outputSelector} #item-count`);

        if (subtotal) subtotal.innerText = `$${this.itemTotal.toFixed(2)}`;
        if (itemCountEl) itemCountEl.innerText = `${itemCount}`;
    }

    calculateOrderTotal() {
        this.tax = this.itemTotal * 0.06;
        this.shipping = this.list.length > 0 ? 10 + 2 * (this.list.length - 1) : 0;
        this.orderTotal = this.itemTotal + this.tax + this.shipping;
        this.displayOrderTotals();
    }

    displayOrderTotals() {
        const subtotal = document.querySelector(`${this.outputSelector} #subtotal`);
        const tax = document.querySelector(`${this.outputSelector} #tax`);
        const shipping = document.querySelector(`${this.outputSelector} #shipping`);
        const total = document.querySelector(`${this.outputSelector} #order-total`);

        if (subtotal) subtotal.innerText = `$${this.itemTotal.toFixed(2)}`;
        if (tax) tax.innerText = `$${this.tax.toFixed(2)}`;
        if (shipping) shipping.innerText = `$${this.shipping.toFixed(2)}`;
        if (total) total.innerText = `$${this.orderTotal.toFixed(2)}`;
    }

    packageItems(items) {
        return items.map((item) => ({
            id: item.Id ?? item.id,
            name: item.Name ?? item.name,
            price: Number(item.FinalPrice ?? item.price ?? 0),
            quantity: Number(item.Quantity ?? item.quantity ?? 1),
        }));
    }

    formDataToJSON(formElement) {
        const formData = new FormData(formElement);
        const convertedJSON = {};

        formData.forEach((value, key) => {
            convertedJSON[key] = value;
        });

        return convertedJSON;
    }

    async checkout(form) {
        try {
            const order = this.formDataToJSON(form);
            order.orderDate = new Date().toISOString();
            order.orderTotal = this.orderTotal.toFixed(2);
            order.tax = this.tax.toFixed(2);
            order.shipping = this.shipping;
            order.items = this.packageItems(this.list);

            return await this.externalServices.checkout(order);
        } catch (err) {
            console.error('Checkout error:', err);
            throw err;
        }
    }

    async handleSubmit(event) {
        event.preventDefault();
        const form = event.target;

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        this.calculateOrderTotal();

        try {
            const response = await this.checkout(form);
            console.log('Checkout response:', response);
            localStorage.removeItem(this.key);
            window.location.href = 'success.html';
        } catch (error) {
            console.error('Checkout failed:', error);
            const message = error && error.message ? error.message : 'Order submission failed.';
            if (typeof message === 'object') {
                alertMessage(JSON.stringify(message));
            } else {
                alertMessage(message);
            }
        }
    }
}
