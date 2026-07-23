export async function fetchUsers() {
  const status = document.getElementById('status');

  try {
    status.textContent = 'Loading...';
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await response.json();

    window._users = data;
    renderUsers(data);
    status.textContent = 'Loaded';
  } catch (error) {
    status.innerHTML = 'Failed <button id="retry">Retry</button>';
    document.getElementById('retry').onclick = fetchUsers;
  }
}

function renderUsers(users) {
  const usersContainer = document.getElementById('users');
  usersContainer.innerHTML = '';

  users.forEach((user) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<strong>${user.name}</strong><p>${user.email}</p>`;
    usersContainer.appendChild(card);
  });
}