
# Cache Strategies — MaisonMarket

## 1. React Query Default Behaviour

The application uses TanStack Query Devtools to inspect cached queries.

Global configuration:

| Setting | Value | Purpose |
|---|---|---|
| staleTime | 0 ms | Data is immediately considered stale |
| gcTime | 5 minutes | Inactive queries remain cached for 5 minutes |
| retry | 1 | Failed queries retry once |
| refetchOnMount | true | Stale queries refetch when mounted |
| refetchOnWindowFocus | true | Stale queries refetch when the window regains focus |
| refetchOnReconnect | true | Stale queries refetch after reconnecting |

## 2. Query Freshness Policy

| Query | staleTime | gcTime | Reason |
|---|---:|---:|---|
| Product list | 2 minutes | 10 minutes | Product catalogue changes occasionally |
| Product details | 5 minutes | 30 minutes | Details can remain fresh longer |
| Order status | 0 ms | 2 minutes | Order updates need frequent checking |

## 3. Query Key Factories

Query keys are centralized in `src/lib/queryKeys.js`.

- Product list: `["products", "list", "all"]`
- Product details: `["products", "detail", id]`
- Order status: `["orders", "status", orderId]`

This keeps query identification consistent and makes invalidation easier.

## 4. Refetching and Polling

Order status is checked every 5 seconds.

Polling stops when the status becomes `delivered`.

Background polling is disabled to avoid unnecessary requests when the application is not visible.

## 5. Optimistic Favourite Updates

Favourite updates immediately change the interface before the server responds.

The mutation:

1. Cancels ongoing product queries.
2. Saves previous cached data.
3. Updates product list and detail caches.
4. Restores previous data if the request fails.
5. Invalidates affected queries after the mutation settles.

A local `Map` preserves favourite choices across refetches because DummyJSON simulates updates rather than permanently storing them.

## 6. Instant Product Details

Product details use `initialData` from the existing product-list cache.

This allows product information to appear immediately while the detail query uses its freshness policy.

## 7. HTTP Cache Inspection

Browser Network DevTools observations:

To complete this section:

- Open the application in Chrome or Firefox.
- Open Developer Tools and select Network.
- Reload the page.
- Inspect the Size or Transferred column.
- Identify three responses served from memory cache or disk cache.
- Inspect a response's Cache-Control header.

### Observed cached responses

| Resource | Cache source | Observation |
|---|---|---|
| To be recorded | Memory cache / Disk cache | To be inspected |
| To be recorded | Memory cache / Disk cache | To be inspected |
| To be recorded | Memory cache / Disk cache | To be inspected |

### Cache-Control header

Record the actual Cache-Control header observed in Network DevTools:

`To be recorded`

## 8. Reflection

TanStack Query provides application-level caching, freshness management, background refetching, and cache invalidation.

HTTP caching is handled separately by the browser and server through response headers.

Using both strategies improves perceived performance and reduces unnecessary network requests.
