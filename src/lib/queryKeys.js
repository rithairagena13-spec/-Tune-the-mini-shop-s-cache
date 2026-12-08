
export const queryKeys = {
  products: {
    all: ["products"],
    lists: () => ["products", "list"],
    list: () => ["products", "list", "all"],
    details: () => ["products", "detail"],
    detail: (id) => ["products", "detail", id],
  },

  orders: {
    all: ["orders"],
    status: (orderId) => ["orders", "status", orderId],
  },
};
