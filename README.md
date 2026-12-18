# WDMSTORE — React Shopping Cart

A modern, responsive e-commerce shopping cart web application built with **React**, **Vite**, **Tailwind CSS**, and **React Router**. Designed to let users browse tech products, search and filter by category, inspect product details, manage their shopping cart, and complete a simulated checkout flow.

---

## Features

- **Product Catalog (`/`):** Displays 16 tech items (Laptops, Phones, Tablets, Cameras) with pricing in `₹`, category badges, and quick **Add to Cart** actions.
- **Live Search & Category Filtering:** Filter products in real time by name or description via `SearchFilter`, and narrow results with category pills (`All`, `Laptop`, `Phone`, `Tablet`, `Camera`) via `CategoryFilter`.
- **Product Detail View (`/product/:id`):** Dedicated product page showing the product image, price, description, and key highlights.
- **Shopping Cart (`/cart`):** Global cart state powered by React Context (`CartContext`) supporting item addition, quantity increment/decrement, single-item removal, cart clearing, live navbar badge count, and order total calculation.
- **Toast Notifications:** Instant dark-themed toast feedback on cart updates powered by `react-toastify`.
- **Checkout & Order Confirmation (`/checkout`):** Shipping information form (`name`, `address`, `city`, `Pin Code`) paired with a live order summary; submitting clears the cart and displays an `OrderConfirmation` screen with the entered delivery details.

---

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | React 19 (`react`, `react-dom`) |
| Build Tool | Vite 8 (`vite`, `@vitejs/plugin-react`) |
| Styling | Tailwind CSS v4 (`tailwindcss`, `@tailwindcss/vite`) |
| Routing | React Router DOM v7 (`react-router-dom`) |
| Icons | Lucide React (`lucide-react`) |
| Notifications | React Toastify (`react-toastify`) |
| Linting | ESLint (`eslint`) |

---

## Routes

| Path | Page Component | Description |
| --- | --- | --- |
| `/` | `ProductList` | Product catalog with search bar and category filters |
| `/product/:id` | `ProductDetail` | Individual product overview |
| `/cart` | `Cart` | Cart items list, quantity controls, and order summary |
| `/checkout` | `Checkout` | Shipping form, order summary, and order confirmation |

---

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── Components/
│   │   ├── Cartitem.jsx          # Cart item row with +/- quantity and remove button
│   │   ├── CategoryFilter.jsx    # Category filter buttons
│   │   ├── Footer.jsx            # Site footer
│   │   ├── Loading.jsx           # Loading placeholder component
│   │   ├── Navbar.jsx            # Sticky header with brand logo and cart badge
│   │   ├── ProductCard.jsx       # Product card with price badge and Add to Cart
│   │   └── SearchFilter.jsx      # Search input for filtering products
│   ├── Context/
│   │   └── CartContext.jsx       # Cart state provider & useCart hook
│   ├── Pages/
│   │   ├── Cart.jsx              # Shopping cart page
│   │   ├── Checkout.jsx          # Checkout form & summary page
│   │   ├── OrderConformation.jsx # Order confirmed view
│   │   ├── ProductDetail.jsx     # Product details page
│   │   └── ProductList.jsx       # Home catalog page
│   ├── data/
│   │   └── product.js            # Static product catalog data
│   ├── App.jsx                   # Router and layout setup
│   ├── index.css                 # Tailwind CSS entry & base body styles
│   └── main.jsx                  # App entry wrapped with CartProvider
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended) and **npm**

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd "React Shopping cart Project"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Visit the local URL printed by Vite in your terminal (typically `http://localhost:5173`).

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |
