
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateFavorite } from "../api/favorites";
import { queryKeys } from "../lib/queryKeys";

export default function useToggleFavorite() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ productId, isFavorite }) =>
      updateFavorite(productId, isFavorite),

    onMutate: async ({ productId, isFavorite }) => {
      await Promise.all([
        queryClient.cancelQueries({
          queryKey: queryKeys.products.lists(),
        }),
        queryClient.cancelQueries({
          queryKey: queryKeys.products.detail(productId),
        }),
      ]);

      const previousLists = queryClient.getQueriesData({
        queryKey: queryKeys.products.lists(),
      });

      const previousDetail = queryClient.getQueryData(
        queryKeys.products.detail(productId)
      );

      queryClient.setQueriesData(
        { queryKey: queryKeys.products.lists() },
        (oldData) => {
          if (!oldData?.products) return oldData;

          return {
            ...oldData,
            products: oldData.products.map((product) =>
              product.id === productId
                ? { ...product, isFavorite }
                : product
            ),
          };
        }
      );

      queryClient.setQueryData(
        queryKeys.products.detail(productId),
        (oldData) =>
          oldData ? { ...oldData, isFavorite } : oldData
      );

      return { previousLists, previousDetail, productId };
    },

    onError: (_error, _variables, context) => {
      context?.previousLists?.forEach(([key, data]) => {
        queryClient.setQueryData(key, data);
      });

      if (context?.previousDetail) {
        queryClient.setQueryData(
          queryKeys.products.detail(context.productId),
          context.previousDetail
        );
      }
    },

    onSettled: async (_data, _error, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.products.lists(),
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.products.detail(variables.productId),
        }),
      ]);
    },
  });

  return {
    toggleFavorite: mutation.mutate,
    isUpdating: mutation.isPending,
    error: mutation.error,
  };
}
