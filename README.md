# 🍴 TastyBites — Recipe Explorer (Intermediate React App)

A food/recipe web app for learning **intermediate React**. Browse recipes by
category, search thousands of dishes, and view full ingredients, step-by-step
instructions, and cooking videos — all from a live food API.

Built with the latest libraries and a clean, layered architecture.

## Tech Stack

| Concern        | Library                          | Version |
| -------------- | -------------------------------- | ------- |
| UI             | React                            | 19      |
| Build tool     | Vite                             | 8       |
| Routing        | React Router DOM                 | 7       |
| Data fetching  | TanStack Query (+ Devtools)      | 5       |
| HTTP client    | Axios                            | 1.x     |
| Styling        | Tailwind CSS                     | 4       |

Recipe data comes from the free [TheMealDB API](https://www.themealdb.com/api.php) — no API key required.

## What you can do

- **Home** — hero + a random "Surprise me" recipe you can re-roll.
- **Categories** — browse all meal categories (Beef, Seafood, Dessert…).
- **Category recipes** — see every dish in a category, with search + pagination.
- **Recipe detail** — image, ingredients with measures, numbered instructions,
  tags, source link, and an embedded YouTube video.
- **Search** — find recipes by name as you type (debounced live search).

## Features demonstrated

- **API layer** (`src/api/`) — a configured Axios instance + small service
  functions, including a helper that flattens TheMealDB's awkward
  `strIngredient1..20` fields into a clean array.
- **Data fetching** (`src/hooks/`) — TanStack Query hooks with caching, the
  `enabled` option (don't fetch without input), and per-query stale times.
- **Routing** — React Router with a shared `Layout`, URL params (`:id`,
  `:name`), and a 404 route.
- **Reusable components** — Navbar, Loader, ErrorMessage, SearchBar, MealCard,
  CategoryCard, Pagination.
- **Custom hook** — `useDebounce` for live search.
- **Styling** — Tailwind CSS 4 with responsive grids and dark mode.

## Project structure

```
src/
├── api/          # axios client + service functions (meals, categories)
├── components/   # reusable UI (MealCard, CategoryCard, Navbar, …)
├── hooks/        # TanStack Query hooks + useDebounce
├── lib/          # queryClient configuration
├── pages/        # routes: Home, Categories, CategoryMeals, MealDetail, Search, NotFound
├── App.jsx       # route definitions
└── main.jsx      # providers (Router + QueryClient) + entry
```

## Getting started

> Requires **Node 20.19+ or 22.12+**. If you use `nvm`: `nvm use 22`.

```bash
npm install
npm run dev      # start dev server at http://localhost:5173
npm run build    # production build
npm run preview  # preview the build
npm run lint     # run ESLint
```

## Configuration

Copy `.env.example` to `.env` to override the API base URL:

```
VITE_API_BASE_URL=https://www.themealdb.com/api/json/v1/1
```

When unset, it falls back to TheMealDB's free demo API.

---

For a full, detailed walkthrough of the architecture and every file, see
[DOCUMENTATION.md](DOCUMENTATION.md).
