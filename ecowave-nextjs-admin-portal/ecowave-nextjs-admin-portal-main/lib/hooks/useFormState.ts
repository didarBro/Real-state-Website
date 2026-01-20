'use client';
import { useState, useCallback } from 'react';

interface UseFormStateOptions<T> {
    initialData: T;
}

export const useFormState = <T extends Record<string, any>>({ initialData }: UseFormStateOptions<T>) => {
    const [isAdding, setIsAdding] = useState(false);
    const [editingItem, setEditingItem] = useState<T | null>(null);
    const [formData, setFormData] = useState<T | null>(null);

    const startAdd = useCallback(() => {
        setFormData(initialData);
        setEditingItem(null);
        setIsAdding(true);
    }, [initialData]);

    const startEdit = useCallback((item: T) => {
        setFormData({ ...item });
        setEditingItem(item);
        setIsAdding(false);
    }, []);

    const handleCancel = useCallback(() => {
        setFormData(null);
        setEditingItem(null);
        setIsAdding(false);
    }, []);

    const handleFormChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => prev ? { ...prev, [name]: value } : initialData);
    }, [initialData]);

    const updateFormData = useCallback((updates: Partial<T>) => {
        setFormData(prev => prev ? { ...prev, ...updates } : initialData);
    }, [initialData]);

    const isEditingMode = isAdding || editingItem !== null;

    return {
        isAdding,
        editingItem,
        formData,
        setFormData,
        startAdd,
        startEdit,
        handleCancel,
        handleFormChange,
        updateFormData,
        isEditingMode
    };
};

