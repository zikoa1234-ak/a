import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getItems,
  getItemById,
  getAllItems,
  createItem,
  updateItem,
  archiveItem as archiveItemService,
  restoreItem as restoreItemService,
  deleteItemPermanently,
  getLowStockItems,
  getCategories,
  adjustStock,
} from '@/services/inventory';
import { useToast } from '@/store/ToastContext';
import type { InventoryItem, ItemFormData, FilterState, SortState } from '@/types';

export function useItems(params?: { filter?: FilterState; sort?: SortState; page?: number; pageSize?: number }) {
  return useQuery({
    queryKey: ['items', params],
    queryFn: () => getItems(params),
    staleTime: 10000,
  });
}

export function useItem(id: string | undefined) {
  return useQuery({
    queryKey: ['item', id],
    queryFn: () => getItemById(id!),
    enabled: !!id,
  });
}

export function useAllItems() {
  return useQuery({
    queryKey: ['items', 'all'],
    queryFn: getAllItems,
    staleTime: 30000,
  });
}

export function useLowStockItems() {
  return useQuery({
    queryKey: ['items', 'low-stock'],
    queryFn: getLowStockItems,
    refetchInterval: 30000,
  });
}

export function useItemCategories() {
  return useQuery({
    queryKey: ['item-categories'],
    queryFn: getCategories,
    staleTime: 60000,
  });
}

export function useCreateItem() {
  const queryClient = useQueryClient();
  const { addToast } = useToast();
  return useMutation({
    mutationFn: (data: ItemFormData) => createItem(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
      addToast({ title: 'Item Created', message: 'Item has been added successfully.', type: 'success' });
    },
    onError: (error: any) => {
      addToast({ title: 'Error', message: error?.message || 'Failed to create item.', type: 'error' });
    },
  });
}

export function useUpdateItem() {
  const queryClient = useQueryClient();
  const { addToast } = useToast();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<InventoryItem> }) => updateItem(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
      queryClient.invalidateQueries({ queryKey: ['item', id] });
      addToast({ title: 'Item Updated', message: 'Item has been updated successfully.', type: 'success' });
    },
    onError: (error: any) => {
      addToast({ title: 'Error', message: error?.message || 'Failed to update item.', type: 'error' });
    },
  });
}

export function useArchiveItem() {
  const queryClient = useQueryClient();
  const { addToast } = useToast();
  return useMutation({
    mutationFn: (id: string) => archiveItemService(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
      addToast({ title: 'Item Archived', message: 'Item has been archived.', type: 'info' });
    },
    onError: (error: any) => {
      addToast({ title: 'Error', message: error?.message || 'Failed to archive item.', type: 'error' });
    },
  });
}

export function useRestoreItem() {
  const queryClient = useQueryClient();
  const { addToast } = useToast();
  return useMutation({
    mutationFn: (id: string) => restoreItemService(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
      addToast({ title: 'Item Restored', message: 'Item has been restored to active.', type: 'success' });
    },
    onError: (error: any) => {
      addToast({ title: 'Error', message: error?.message || 'Failed to restore item.', type: 'error' });
    },
  });
}

export function useDeleteItem() {
  const queryClient = useQueryClient();
  const { addToast } = useToast();
  return useMutation({
    mutationFn: (id: string) => deleteItemPermanently(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
      addToast({ title: 'Item Deleted', message: 'Item has been permanently deleted.', type: 'warning' });
    },
    onError: (error: any) => {
      addToast({ title: 'Error', message: error?.message || 'Failed to delete item.', type: 'error' });
    },
  });
}

export function useAdjustStock() {
  const queryClient = useQueryClient();
  const { addToast } = useToast();
  return useMutation({
    mutationFn: ({ itemId, newQuantity }: { itemId: string; newQuantity: number }) => adjustStock(itemId, newQuantity),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
      addToast({ title: 'Stock Adjusted', message: 'Stock quantity has been updated.', type: 'success' });
    },
    onError: (error: any) => {
      addToast({ title: 'Error', message: error?.message || 'Failed to adjust stock.', type: 'error' });
    },
  });
}