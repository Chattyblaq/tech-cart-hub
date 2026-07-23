import { Product, DiscountedProduct } from './product.js';
import { fetchUsers } from './fetchUsers.js';
import { add, render } from './cart.js';

const products = [
  new Product(1, 'Laptop', 1200),
  new Product(2, 'Phone', 800),
  new DiscountedProduct(3, 'Headphones', 300, 10),
];

function renderProducts() {
  const productsContainer = document.getElementById('products');
  productsContainer.innerHTML = '';

  products.forEach((product) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <strong>${product.name}</strong>
      <p>Price incl. tax: K${product.withTax().toFixed(2)}</p>
    `;

    const button = document.createElement('button');
    button.textContent = 'Add to Cart';
    button.className = 'primary-btn';
    button.onclick = () => add(product);

    card.appendChild(button);
    productsContainer.appendChild(card);
  });
}

function renderUsers(query = '') {
  const usersContainer = document.getElementById('users');
  const users = (window._users || []).filter((user) =>
    user.name.toLowerCase().includes(query.toLowerCase())
  );

  usersContainer.innerHTML = '';

  users.forEach((user) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<strong>${user.name}</strong><p>${user.email}</p>`;
    usersContainer.appendChild(card);
  });
}

const loadUsersButton = document.getElementById('load-users');
const searchInput = document.getElementById('search');
const usersContainer = document.getElementById('users');

searchInput.addEventListener('input', (event) => {
  renderUsers(event.target.value);
});

loadUsersButton.addEventListener('click', async () => {
  loadUsersButton.disabled = true;
  loadUsersButton.textContent = 'Loading...';

  await fetchUsers();

  searchInput.hidden = false;
  usersContainer.hidden = false;
  loadUsersButton.textContent = 'Reload Users';
  loadUsersButton.disabled = false;
});

renderProducts();
render();