# ZAPTRO

ZAPTRO is a modern e-commerce style web app built with **React 19**, **Vite**, and **Tailwind CSS**. It includes product browsing, cart, contact and about pages, location-aware navigation, and **Clerk** authentication.

## Features

- Home page with product carousel
- Products, cart, about, and contact routes
- Responsive navbar with geolocation (OpenStreetMap Nominatim)
- Clerk sign-in integration
- Shared app state via React context

## Tech stack

| Layer | Tools |
|--------|--------|
| UI | React, Tailwind CSS v4, Lucide React, React Icons |
| Routing | React Router v7 |
| Auth | Clerk (`@clerk/clerk-react`) |
| HTTP | Axios |
| Build | Vite 8, Oxlint |

## Getting started

### Prerequisites

- Node.js 20+ recommended
- A [Clerk](https://clerk.com/) application (publishable key)

### Setup

```bash
git clone https://github.com/khushikumari999001-a11y/ZAPTRO.git
cd ZAPTRO
npm install
cp .env.example .env
# Edit .env and set VITE_CLERK_PUBLISHABLE_KEY
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build |
| `npm run lint` | Run Oxlint |

## Project structure

```
src/
  components/   # Navbar, Carousel, etc.
  context/      # DataContext
  pages/        # Home, Products, Cart, About, Contact
  App.jsx       # Routes and layout
  main.jsx      # Clerk provider + entry
```

## License

Private project — see repository owner for usage terms.