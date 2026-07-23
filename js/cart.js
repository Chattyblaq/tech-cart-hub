import { load, save } from './storage.js';

let cart = load();

export function add(product) {
  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    existingItem.q += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.withTax(),
      q: 1,
    });
  }

  save(cart);
  render();
}

export function render() {
  const cartContainer = document.getElementById('cart');
  cartContainer.innerHTML = '';

  let total = 0;
  let quantity = 0;

  cart.forEach((item) => {
    total += item.price * item.q;
    quantity += item.q;

    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `<span>${item.name} ×${item.q}</span>`;

    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.onclick = () => {
      cart = cart.filter((entry) => entry.id !== item.id);
      save(cart);
      render();
    };

    row.appendChild(removeButton);
    cartContainer.appendChild(row);
  });

  document.getElementById('cartBadge').textContent = `Cart (${quantity})`;
  document.getElementById('total').textContent = `Total: K${total.toFixed(2)}`;

  document.getElementById('clear').onclick = () => {
    cart = [];
    save(cart);
    render();
  };
}