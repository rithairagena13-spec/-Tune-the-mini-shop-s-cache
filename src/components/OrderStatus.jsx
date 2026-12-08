
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, Clock3, Package, Truck } from "lucide-react";
import { getOrderStatus } from "../api/orders";
import { queryKeys } from "../lib/queryKeys";

const statusIcons = {
  processing: Clock3,
  shipped: Package,
  "out for delivery": Truck,
  delivered: CheckCircle2,
};

export default function OrderStatus({ orderId = 1048 }) {
  const { data, isPending, isError, error } = useQuery({
    queryKey: queryKeys.orders.status(orderId),
    queryFn: () => getOrderStatus(orderId),
    refetchInterval: (query) =>
      query.state.data?.status === "delivered" ? false : 5000,
    refetchIntervalInBackground: false,
    staleTime: 0,
  });

  if (isPending) {
    return (
      <div className="animate-pulse rounded-2xl bg-white p-6">
        <div className="h-5 w-40 rounded bg-[#EAE4E8]" />
        <div className="mt-4 h-10 rounded bg-[#F5F1F4]" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-2xl border border-red-100 bg-white p-5 text-sm text-red-600">
        {error.message}
      </div>
    );
  }

  const Icon = statusIcons[data.status];

  return (
    <section className="rounded-2xl border border-[#EAE4E8] bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B7795A]">
            Order tracking
          </p>
          <h3 className="mt-1 text-lg font-bold text-[#29252B]">
            Order #{data.id}
          </h3>
        </div>

        <span className="rounded-full bg-[#F0EAF0] px-3 py-1.5 text-xs font-semibold capitalize text-[#8B6F8E]">
          {data.status}
        </span>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <div className="rounded-2xl bg-[#F0EAF0] p-4 text-[#8B6F8E]">
          <Icon size={26} />
        </div>

        <div>
          <p className="font-semibold capitalize text-[#29252B]">
            {data.status}
          </p>
          <p className="mt-1 text-xs text-[#817681]">
            {data.status === "delivered"
              ? "Your order has arrived."
              : "Checking for the latest order update every 5 seconds."}
          </p>
        </div>
      </div>

      <p className="mt-5 border-t border-[#F0EAF0] pt-4 text-xs text-[#A49AA4]">
        Last updated: {new Date(data.updatedAt).toLocaleTimeString()}
      </p>
    </section>
  );
}


import { useQuery } from "@tanstack/react-query";
import {
  CheckCircle2,
  Clock3,
  Package,
  Truck,
} from "lucide-react";
import { getOrderStatus } from "../api/orders";
import { queryKeys } from "../lib/queryKeys";

const statusIcons = {
  processing: Clock3,
  shipped: Package,
  "out for delivery": Truck,
  delivered: CheckCircle2,
};

export default function OrderStatus({ orderId = 1048 }) {
  const { data, isPending, isError, error } = useQuery({
    queryKey: queryKeys.orders.status(orderId),
    queryFn: () => getOrderStatus(orderId),
    refetchInterval: (query) =>
      query.state.data?.status === "delivered" ? false : 5000,
    refetchIntervalInBackground: false,
    staleTime: 0,
  });

  if (isPending) {
    return (
      <div className="animate-pulse rounded-2xl bg-[#FFFDF9] p-6">
        <div className="h-5 w-40 rounded bg-[#E8DED1]" />
        <div className="mt-4 h-10 rounded bg-[#F0E7DC]" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-2xl border border-red-200 bg-[#FFFDF9] p-5 text-sm text-red-700">
        {error.message}
      </div>
    );
  }

  const Icon = statusIcons[data.status];

  return (
    <section className="rounded-2xl border border-[#E8DED1] bg-[#FFFDF9] p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B58A52]">
            Order tracking
          </p>
          <h3 className="mt-2 text-lg font-extrabold text-[#542D35]">
            Order #{data.id}
          </h3>
        </div>

        <span className="rounded-full bg-[#F0E7DC] px-4 py-2 text-xs font-bold capitalize text-[#754653]">
          {data.status}
        </span>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <div className="rounded-2xl bg-[#F0E7DC] p-4 text-[#542D35]">
          <Icon size={27} />
        </div>

        <div>
          <p className="font-bold capitalize text-[#542D35]">
            {data.status}
          </p>
          <p className="mt-1 text-sm text-[#8D8178]">
            {data.status === "delivered"
              ? "Your order has arrived."
              : "Checking for the latest order update every 5 seconds."}
          </p>
        </div>
      </div>

      <p className="mt-5 border-t border-[#EEE5DB] pt-4 text-xs text-[#A99C90]">
        Last updated: {new Date(data.updatedAt).toLocaleTimeString()}
      </p>
    </section>
  );
}
