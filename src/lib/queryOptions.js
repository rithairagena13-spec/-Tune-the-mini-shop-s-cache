
import { queryOptions } from "@tanstack/react-query";
import { getProducts, getProduct } from "../api/products";
import { getOrderStatus } from "../api/orders";
import { queryKeys } from "./queryKeys";

export const productQueries = {
  list: () =>
    queryOptions({
      queryKey: queryKeys.products.list(),
      queryFn: getProducts,
      staleTime: 2 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
    }),

  detail: (id) =>
    queryOptions({
      queryKey: queryKeys.products.detail(id),
      queryFn: () => getProduct(id),
      staleTime: 5 * 60 * 1000,
      gcTime: 30 * 60 * 1000,
    }),
};

export const orderQueries = {
  status: (orderId) =>
    queryOptions({
      queryKey: queryKeys.orders.status(orderId),
      queryFn: () => getOrderStatus(orderId),
      staleTime: 0,
      gcTime: 2 * 60 * 1000,
      refetchInterval: (query) =>
        query.state.data?.status === "delivered" ? false : 5000,
      refetchIntervalInBackground: false,
      refetchOnWindowFocus: false,
    }),
};
