import CheckoutProcess from './CheckoutProcess.mjs';

const checkoutProcess = new CheckoutProcess('so-cart', '.order-summary', '#checkout-form');
checkoutProcess.init();