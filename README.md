# DVT Tech Challenge - Angular Storefront

This is a small Angular storefront application built for the DVT frontend challenge.

## What is implemented

- Product listing from Fake Store API (`https://fakestoreapi.com/products`)
- Semantic product cards with title, category, image, price, and description
- Add-to-cart interactions from the product grid
- Dedicated cart route with quantity controls, remove, and clear cart
- Signal-based centralized cart state (`CartService`)
- Basic loading and error states for product fetching
- Simple, polished styling with mobile-friendly behavior

## Tech choices

- Angular CLI generated project
- Angular Router for multiple routes (`/products`, `/cart`)
- Angular Signals for cart state management
- `HttpClient` for network requests

## Run locally

Install dependencies:

```bash
npm install --cache ./.npm-cache
```

Start the dev server:

```bash
npx ng serve
```

Then open `http://localhost:4200`.

## Build

```bash
npx ng build
```

## Notes

- A project-local npm cache was used due to permission issues with the global npm cache in this environment.
- AI-assisted steps were used for project setup, scaffolding, and iterative implementation support.
