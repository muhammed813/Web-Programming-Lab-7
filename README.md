# Assignment 7 - Multi-Page Online Shop

Student: Muhammed Avni Talay
Student ID: 240408022

## File Organization

- src/api/productsApi.js: pure fetch functions for loading all products and a single product with AbortSignal and HTTP error handling
- src/api/authApi.js: simulated login function returning a Promise after 500ms
- src/hooks/useFetch.js: custom hook using useReducer, useEffect and AbortController to load async data safely
- src/hooks/useLocalStorage.js: custom hook mirroring useState while persisting values in localStorage
- src/context/AuthContext.jsx: AuthProvider and useAuth hook backed by Context API and useReducer
- src/store/cartStore.js: Zustand store for cart items with immutable updates and localStorage persistence via subscribe
- src/components/Layout.jsx: shared page wrapper with NavBar, Outlet and footer
- src/components/NavBar.jsx: navigation links with active styling, cart item count selector, theme toggle and auth controls
- src/components/ProductCard.jsx: renders a single product card in the catalog
- src/components/ProtectedRoute.jsx: redirects unauthenticated users to /login while preserving the intended path
- src/pages/Home.jsx: landing page
- src/pages/ProductList.jsx: catalog page with URL query-string filtering and derived categories
- src/pages/ProductDetail.jsx: detail page reading :id from route params, handling unknown ids and allowing add-to-cart
- src/pages/Cart.jsx: protected cart page with quantity controls, remove, clear and empty state
- src/pages/Login.jsx: controlled login form redirecting back to the requested page after sign-in
- src/pages/NotFound.jsx: 404 page inside the shared layout
- src/App.jsx: route configuration and theme state management
- src/main.jsx: mounts the app inside BrowserRouter and AuthProvider
- src/index.css: minimal layout and light/dark theme variables

## Reasoning Questions (Section 10)

1. **State choices:** The signed-in user lives in AuthContext (useReducer) because it changes rarely and is needed across routes like NavBar and ProtectedRoute. The cart lives in a Zustand store because it updates frequently and multiple components subscribe to specific parts or actions. Filter values live in the URL query string via useSearchParams so filtered views can be shared and survive refreshes. The product list is loaded into component state through useFetch since it is server data needed by ProductList. The theme lives in App via useLocalStorage so it persists across reloads and applies at the layout root.

2. **Context versus store:** Authentication changes only on login and logout, so putting it in Context does not cause frequent re-renders across the app. The cart changes every time a user adds, removes or updates an item, so Zustand lets components like NavBar select only the total item count and prevents unrelated re-renders. If they were swapped, every cart update could re-render all consumers of a Context even when they only need one field or action.

3. **Custom hooks:** useFetch shares the async fetching lifecycle (useReducer state transitions for loading/error/data, AbortController cleanup and error handling) between ProductList and ProductDetail. It deliberately does not share the actual state values between components, so each component gets its own isolated loading, error and data state.

4. **Route parameters:** The id returned by useParams is always a string. This mattered in ProductDetail when computing the next product link (Number(id) + 1), because doing id + 1 on a string would concatenate instead of adding numbers.

5. **Protected routes:** ProtectedRoute only hides the UI in the browser; a user can still inspect or modify client-side code and state in DevTools. Real security requires a backend server that verifies authentication tokens/sessions on every protected API request.

6. **Deep links:** On a plain static file server, reloading /products/3 would likely return a 404 from the server because no physical file exists at that path. It works on the Vite dev server because Vite automatically falls back to serving index.html for unknown routes so React Router can handle them in the browser.

## Self-Study Notes

- **Updating one query parameter:** I used `new URLSearchParams(searchParams)` to clone existing parameters before calling `.set()` or `.delete()`, so changing category keeps the search text intact.
- **Safe localStorage initialization:** Both `useLocalStorage` and `cartStore` wrap `localStorage.getItem` and `JSON.parse` in try/catch blocks and check types (such as `Array.isArray`) so missing or corrupted data falls back to safe defaults.
- **Light/dark theme:** Implemented by toggling a `.light` or `.dark` class on the root wrapper element and defining CSS custom properties (`--bg`, `--text`, `--surface`, `--border`, `--accent`) inside those classes.

## Challenges Faced

- Keeping `cartStore` persistence outside React using `useCartStore.subscribe` instead of a component `useEffect`.
- Ensuring `ProductDetail` cancels in-flight requests and reloads cleanly when navigating directly from one product id to another.
- Remembering that `ProtectedRoute` is a user-experience feature and not real security.