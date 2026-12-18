# Urban Step

A React storefront built with Vite, Redux Toolkit, React Router, and React Bootstrap. This guide maps the main files and explains how data moves through the app.

## Run the project

```bash
npm install
npm run dev
```

Open the local address printed by Vite. Before sharing changes, run:

```bash
npm run lint
npm run build
```

## Where to find things

| Location | Purpose |
| --- | --- |
| `src/main.jsx` | Starts React, loads the styles, and provides the Redux store to the app. |
| `src/App.jsx` | Defines public, user, seller, and admin routes and connects shared handlers. |
| `src/Layouts/` | Layout wrappers (`PublicLayout`, `UserLayout`, `AdminLayout`) with navbars and sidebars. |
| `src/pages/` | Public and account pages (`Home`, `Products`, `Category`, `ProductDetails`, `Cart`, `Checkout`, `Auth`, `Profile`, etc.). |
| `src/components/` | Shared UI pieces such as `Navbar`, `Footer`, `ProductCard`, and `ShoeCarousel`. |
| `src/User/` | Customer dashboard, order history (`UserOrders`), and user sidebar. |
| `src/Admin/` | Admin/seller dashboard, product management (`ListProducts`, `AddProduct`, `EditProduct`, `ProductForm`), and admin user management (`ListUsers`). |
| `src/utils/Protect.jsx` | Role-based route guard for authenticated routes. |
| `src/data/products.js` | The starter shoe catalog. |
| `src/redux/` | Redux Toolkit slices (`cartSlice`, `ordersSlice`, `productsSlice`, `userSlice`, `themeSlice`) and `store.js` persistence. |
| `src/index.css`, `src/components/components.css`, `src/pages/pages.css` | Global, component, and page styles. |

## How the app works

1. `src/main.jsx` renders `<App />` inside the Redux `Provider`.
2. `src/App.jsx` uses React Router to match public routes, protected customer routes (`/user/dashboard`, `/user/orders`, `/checkout`), and protected staff/admin routes (`/dashboard`, `/product/*`, `/admin/users`).
3. `src/redux/productsSlice.js` loads saved products from `localStorage` (`shoeStoreProducts`) or falls back to `src/data/products.js`. Admin and seller accounts can add, edit, and delete products.
4. `src/redux/cartSlice.js` manages cart items and stock checks, persisting to `localStorage` (`cartItems`).
5. `src/redux/ordersSlice.js` records placed orders in `localStorage` (`shoeStoreOrders`), updates product stock, and clears the cart on checkout.
6. `src/redux/userSlice.js` and `src/redux/store.js` manage registered accounts and the active session in `localStorage` (`shoeStoreUserState`) with roles `user`, `seller`, and `admin`.
7. `src/redux/themeSlice.js` stores the active light or dark theme in `localStorage` (`theme`).

## React and JavaScript concepts to notice

- **Components** are functions that return JSX, such as `ProductCard` and `ProductForm`.
- **Props** pass data or callbacks from a parent component to a child component.
- **Redux Toolkit** stores shared cart, order, product, user, and theme state.
- **Array methods** filter, sort, map, and total products, cart items, and orders (`map`, `filter`, `find`, `reduce`, `some`).
- **React Router** connects URLs to page components and protects routes with `Protect`.
- **Formik** manages forms and **Yup** validates form inputs.

## Current limitations

- This is a demo storefront: products are sample data and there is no backend server.
- The contact form is visual only; it does not send messages.
- All data (products, orders, cart, and accounts including passwords) is stored in browser `localStorage`. This is suitable only for a local demo and must not be used as production authentication.
