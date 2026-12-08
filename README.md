
# MaisonMarket — Cache Strategies

A modern mini-shop built with React, TanStack Query, and Tailwind CSS. This project demonstrates application caching, query freshness, background refetching, optimistic updates, and browser storage.

## Project Overview

MaisonMarket is a product catalogue that allows users to browse products, view product details, manage favourites, and track simulated orders.

The project focuses on improving performance and managing server state efficiently using TanStack Query.

## Features

- Product catalogue with reversed API product ordering.
- Product details with instant initial data from the product-list cache.
- Persistent favourites using browser localStorage.
- Optimistic favourite updates with rollback on failed requests.
- Automatic order status polling every 5 seconds.
- Polling stops when an order reaches delivered.
- Centralized query key factories.
- Reusable query options with individual freshness policies.
- Loading and error states.
- React Query Devtools for inspecting cached queries.
- Responsive interface with a burgundy, warm sand, and muted gold palette.

## Technologies Used

- React 19
- Vite
- JavaScript
- TanStack Query
- Tailwind CSS v4
- Lucide React
- DummyJSON API
- Browser localStorage

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate into the project

```bash
cd week9-cache-strategies
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Run quality checks

```bash
npm run lint
npm run build
```

## Caching Strategy

| Query | staleTime | gcTime |
|---|---:|---:|
| Product list | 2 minutes | 10 minutes |
| Product details | 5 minutes | 30 minutes |
| Order status | 0 ms | 2 minutes |

Query keys and query options are centralized in:

- `src/lib/queryKeys.js`
- `src/lib/queryOptions.js`

## Optimistic Updates

Favourite changes update the interface immediately.

If an update fails, previous cached data is restored. Successful changes are stored in localStorage so they remain available after browser refreshes.

DummyJSON simulates product updates, so localStorage provides persistence for favourite selections in this project.

## Order Tracking

The application simulates order progression:

1. Processing
2. Shipped
3. Out for delivery
4. Delivered

TanStack Query polls every 5 seconds and stops polling when delivery is complete.

## HTTP Caching

Browser HTTP cache behaviour is inspected through the Network tab in Developer Tools.

See `CACHE.md` for the caching policy, refetch behaviour, and recorded HTTP cache observations.

## Learning Outcomes

Through this project, I practised:

- Understanding staleTime and gcTime.
- Creating reusable query key factories.
- Configuring queryOptions.
- Managing cached server state.
- Implementing optimistic mutations and rollback.
- Using query invalidation.
- Implementing conditional polling.
- Understanding browser HTTP caching versus application-level caching.

## Author

Ritha IRAGENA

Week 9 — Day 5 Assignment
