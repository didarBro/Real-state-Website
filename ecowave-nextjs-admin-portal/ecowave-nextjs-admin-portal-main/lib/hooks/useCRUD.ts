'use client';
import { useState, useCallback } from 'react';
import { getData, postData, updateData, deleteData } from '@/services/userService';

interface UseCRUDOptions<T> {
    endpoint: string;
    onSuccess?: (action: 'fetch' | 'create' | 'update' | 'delete') => void;
    onError?: (error: any, action: 'fetch' | 'create' | 'update' | 'delete') => void;
    transformResponse?: (response: any) => T[];
}

export const useCRUD = <T extends Record<string, any>>({
    endpoint,
    onSuccess,
    onError,
    transformResponse
}: UseCRUDOptions<T>) => {
    const [data, setData] = useState<T[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(false);

    // Default transform function
    const defaultTransform = (response: any): T[] => {
        if (response && typeof response === 'object' && 'success' in response && response.data) {
            if (response.data.data && Array.isArray(response.data.data)) {
                return response.data.data;
            }
            if (Array.isArray(response.data)) {
                return response.data;
            }
        }
        if (response && typeof response === 'object' && 'data' in response && Array.isArray(response.data)) {
            return response.data;
        }
        if (Array.isArray(response)) {
            return response;
        }
        return [];
    };

    const transform = transformResponse || defaultTransform;

    const fetchData = useCallback(async () => {
        setIsFetching(true);
        try {
            console.log(`📥 Fetching data from ${endpoint}...`);
            const response = await getData(endpoint);
            console.log('📦 Response:', response);
            
            const transformedData = transform(response);
            setData(transformedData);
            onSuccess?.('fetch');
        } catch (error) {
            console.error(`Error fetching data from ${endpoint}:`, error);
            onError?.(error, 'fetch');
            setData([]);
        } finally {
            setIsFetching(false);
        }
    }, [endpoint, transform, onSuccess, onError]);

    const createItem = useCallback(async (payload: any) => {
        setIsLoading(true);
        try {
            console.log(`➕ Creating item at ${endpoint}...`);
            await postData(endpoint, payload);
            onSuccess?.('create');
            await fetchData();
        } catch (error) {
            console.error('Error creating item:', error);
            onError?.(error, 'create');
            throw error;
        } finally {
            setIsLoading(false);
        }
    }, [endpoint, fetchData, onSuccess, onError]);

    const updateItem = useCallback(async (id: string, payload: any) => {
        setIsLoading(true);
        try {
            console.log(`✏️ Updating item at ${endpoint}/${id}...`);
            await updateData(`${endpoint}/${id}`, payload);
            onSuccess?.('update');
            await fetchData();
        } catch (error) {
            console.error('Error updating item:', error);
            onError?.(error, 'update');
            throw error;
        } finally {
            setIsLoading(false);
        }
    }, [endpoint, fetchData, onSuccess, onError]);

    const deleteItem = useCallback(async (id: string) => {
        setIsLoading(true);
        try {
            console.log(`🗑️ Deleting item at ${endpoint}/${id}...`);
            await deleteData(`${endpoint}/${id}`);
            onSuccess?.('delete');
            await fetchData();
        } catch (error) {
            console.error('Error deleting item:', error);
            onError?.(error, 'delete');
            throw error;
        } finally {
            setIsLoading(false);
        }
    }, [endpoint, fetchData, onSuccess, onError]);

    return {
        data,
        isLoading,
        isFetching,
        fetchData,
        createItem,
        updateItem,
        deleteItem
    };
};

