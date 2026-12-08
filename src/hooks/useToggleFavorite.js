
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
          queryKey: queryKeys.products.details(),
        }),
      ]);

      const previousLists = queryClient.getQueriesData({
        queryKey: queryKeys.products.lists(),
      });

      const previousDetails = queryClient.getQueriesData({
        queryKey: queryKeys.products.details(),
      });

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

      queryClient.setQueriesData(
        { queryKey: queryKeys.products.details() },
        (oldData) =>
          oldData?.id === productId
            ? { ...oldData, isFavorite }
            : oldData
      );

      return { previousLists, previousDetails };
    },

    onError: (_error, _variables, context) => {
      context?.previousLists?.forEach(([key, data]) => {
        queryClient.setQueryData(key, data);
      });

      context?.previousDetails?.forEach(([key, data]) => {
        queryClient.setQueryData(key, data);
      });
    },

    onSettled: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.products.lists(),
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.products.details(),
        }),
      ]);
    },
  });

  return {
    toggleFavorite: mutation.mutate,
    isUpdating: mutation.isPending,
  };
}
