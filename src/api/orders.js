
const orderProgress = new Map();

const statuses = [
  "processing",
  "shipped",
  "out for delivery",
  "delivered",
];

export async function getOrderStatus(orderId) {
  const currentStep = orderProgress.get(orderId) ?? 0;

  const status = statuses[currentStep];

  if (currentStep < statuses.length - 1) {
    orderProgress.set(orderId, currentStep + 1);
  }

  return {
    id: orderId,
    status,
    updatedAt: new Date().toISOString(),
  };
}
