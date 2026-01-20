'use client';
import { useState, useCallback } from 'react';

interface DeleteConfirmationState<T> {
    show: boolean;
    item: T | null;
}

export const useDeleteConfirmation = <T>() => {
    const [deleteConfirmation, setDeleteConfirmation] = useState<DeleteConfirmationState<T>>({
        show: false,
        item: null
    });

    const showDeleteConfirmation = useCallback((item: T) => {
        setDeleteConfirmation({ show: true, item });
    }, []);

    const hideDeleteConfirmation = useCallback(() => {
        setDeleteConfirmation({ show: false, item: null });
    }, []);

    const confirmDelete = useCallback(async (onDelete: (item: T) => Promise<void>) => {
        if (!deleteConfirmation.item) return;
        
        try {
            await onDelete(deleteConfirmation.item);
            hideDeleteConfirmation();
        } catch (error) {
            // Error handling should be done in the onDelete callback
            hideDeleteConfirmation();
            throw error;
        }
    }, [deleteConfirmation.item, hideDeleteConfirmation]);

    return {
        deleteConfirmation,
        showDeleteConfirmation,
        hideDeleteConfirmation,
        confirmDelete
    };
};

