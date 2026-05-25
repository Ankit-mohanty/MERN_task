import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import itemsApi from '../api/itemsApi.js';

export const useItems = (params = {}) => {
  return useQuery({
    queryKey: ['items', params],
    queryFn: async () => {
      const res = await itemsApi.getItems(params);
      return res.data;
    },
    staleTime: 2 * 60 * 1000,
    keepPreviousData: true,
  });
};

export const useItem = (id) => {
  return useQuery({
    queryKey: ['items', id],
    queryFn: async () => {
      const res = await itemsApi.getItem(id);
      return res.data.data.item;
    },
    enabled: !!id,
  });
};

export const useCreateItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => itemsApi.createItem(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
      toast.success('Item created successfully');
    },
    onError: (error) => {
      const message = error.response?.data?.message || 'Failed to create item';
      toast.error(message);
    },
  });
};

export const useUpdateItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => itemsApi.updateItem(id, data),
    onSuccess: (res, variables) => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
      queryClient.setQueryData(['items', variables.id], res.data.data.item);
      toast.success('Item updated successfully');
    },
    onError: (error) => {
      const message = error.response?.data?.message || 'Failed to update item';
      toast.error(message);
    },
  });
};

export const useDeleteItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => itemsApi.deleteItem(id),
    onMutate: async (id) => {
      // Optimistic update
      await queryClient.cancelQueries({ queryKey: ['items'] });
      const previousItems = queryClient.getQueryData(['items', {}]);
      return { previousItems };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
      toast.success('Item deleted');
    },
    onError: (error, _, context) => {
      if (context?.previousItems) {
        queryClient.setQueryData(['items', {}], context.previousItems);
      }
      const message = error.response?.data?.message || 'Failed to delete item';
      toast.error(message);
    },
  });
};

export const useSavedData = (source) => {
  return useQuery({
    queryKey: ['saved-data', source],
    queryFn: async () => {
      const res = await itemsApi.getSavedData(source);
      return res.data.data.savedData;
    },
    staleTime: 2 * 60 * 1000,
  });
};

export const useSaveExternalData = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => itemsApi.saveExternalData(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['saved-data'] });
      toast.success('Saved to your collection!');
    },
    onError: (error) => {
      const message = error.response?.data?.message || 'Failed to save';
      toast.error(message);
    },
  });
};

export const useDeleteSavedData = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => itemsApi.deleteSavedData(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['saved-data'] });
      toast.success('Removed from collection');
    },
  });
};
