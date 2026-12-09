# Shoe Store

A small React storefront built with Vite. This guide maps the main files and
explains how data moves through the app.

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
| `src/main.jsx` | Starts React, loads the styles, and provides Redux to the app. |
| `src/App.jsx` | Defines the routes and reads the shared product catalog from Redux. |
| `src/pages/` | Page components for the routes. |
| `src/components/` | Shared pieces such as the navigation bar and product cards. |
| `src/data/products.js` | The starter shoe catalog. |
| `src/Admin/` | Admin product list and add-product form. |
| `src/redux/` | User and product slices, store setup, and localStorage persistence. |
| `src/context/ThemeContext.jsx` | Theme state shared with components. |
| `src/index.css`, `src/components/components.css`, `src/pages/pages.css` | Global, component, and page styles. |

## How the app works

1. `src/main.jsx` renders `<App />`. The Redux `Provider` makes the Redux store
   available to components inside the app.
2. `src/App.jsx` uses React Router to choose a page from the current URL. For
   example, `/shoes` shows the shoe list and `/details/1` shows one product.
3. The products slice loads saved products from `localStorage` or uses the
   starter catalog from `src/data/products.js`. The admin form dispatches
   `productAdded`; the Redux store saves the updated catalog under
   `shoeStoreProducts`.
4. Product pages receive the shared catalog as a prop. They pass a product to
   `handleAddToCart` when the shopper selects **Add to Cart**.
5. `App` owns the cart because the cart count, product pages, and cart page all
   need the same data. The cart is saved in `localStorage` under `cartItems`.
6. Account forms dispatch Redux actions from `src/redux/userSlice.js`. The store
   restores and saves that user state using `shoeStoreUserState`.
7. `ThemeProvider` shares the current theme with components such as the
   navigation bar and saves it under `theme`.

## React and JavaScript concepts to notice

- **Components** are functions that return JSX, such as `ProductCard`.
- **Props** pass data or functions from a parent to a child.
- **State** remembers values that can change; `useState` is used for the cart.
- **Effects** synchronize React state with browser storage; `useEffect` saves
  the cart when it changes.
- **Context** shares the theme without passing it through every component.
- **Redux** stores the product catalog and account data used by multiple pages.
- **Array methods** help display and find products: `map` renders lists,
  `filter` selects a category, `find` selects a product, and `reduce` totals
  the cart.
- **React Router** connects URLs to page components.
- **Formik** manages the account forms, and **Yup** describes their validation
  rules.

## Current limitations

- This is a demo storefront: products are sample data and there is no backend.
- The contact form is visual only; it does not send messages.
- Admin product additions are stored only in this browser; the page does not
  support editing or deleting products.
- Demo account data, including passwords, is stored in browser `localStorage`.
  This is not secure authentication and must not be used for real accounts.
