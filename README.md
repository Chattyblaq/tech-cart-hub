# Tech Cart Hub

A simple front-end shopping cart app built with HTML, CSS, and JavaScript modules. The project displays products, lets users add items to a cart, and includes an optional user list that can be loaded from a public API.

## Features
- Browse product cards with tax-inclusive pricing
- Add products to a shopping cart
- View cart item quantities and total cost
- Load users from JSONPlaceholder on demand
- Search loaded users by name
- Responsive and clean user interface

## Project Structure
- index.html - Main page layout
- css/style.css - Styling for the app
- js/main.js - App entry point and UI rendering
- js/product.js - Product classes
- js/cart.js - Cart logic and rendering
- js/fetchUsers.js - User loading from API
- js/storage.js - Local storage helpers

## How to Run
1. Open the project folder in VS Code.
2. Start a live server (for example, using the Live Server extension).
3. Open the generated local URL in your browser.

## Notes
- The app uses ES modules, so it should be served from a local web server rather than opened directly as a file.
- The cart is stored in the browser's local storage, so it will persist across refreshes.
