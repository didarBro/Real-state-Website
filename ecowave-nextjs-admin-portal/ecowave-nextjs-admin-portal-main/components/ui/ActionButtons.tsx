'use client';
import React from 'react';
import { Save, X, Loader2, Edit, Trash2 } from 'lucide-react';
import { THEME_STYLE } from '@/lib/constants';

interface FormActionButtonsProps {
    onSave: () => void;
    onCancel: () => void;
    isLoading: boolean;
    saveLabel?: string;
    cancelLabel?: string;
}

export const FormActionButtons: React.FC<FormActionButtonsProps> = ({ 
    onSave, 
    onCancel, 
    isLoading,
    saveLabel = 'Save Entry',
    cancelLabel = 'Cancel'
}) => {
    return (
        <div className="flex justify-end space-x-4 mt-8 pt-4 border-t">
            <button 
                onClick={onCancel} 
                className="px-6 py-2 bg-gray-300 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-400 transition"
            >
                <X className="w-5 h-5 inline mr-1" /> {cancelLabel}
            </button>
            <button
                onClick={onSave}
                disabled={isLoading}
                className={`px-6 py-2 text-white font-semibold rounded-lg shadow-md transition flex items-center ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:opacity-90'}`}
                style={THEME_STYLE}
            >
                {isLoading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Save className="w-5 h-5 inline mr-2" />}
                {isLoading ? 'Saving...' : saveLabel}
            </button>
        </div>
    );
};

interface ItemActionButtonsProps {
    onEdit: () => void;
    onDelete: () => void;
}

export const ItemActionButtons: React.FC<ItemActionButtonsProps> = ({ onEdit, onDelete }) => {
    return (
        <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
                onClick={onEdit} 
                className="bg-white hover:bg-yellow-50 p-2 rounded-full shadow-lg transition"
            >
                <Edit className="w-4 h-4 text-yellow-600" />
            </button>
            <button 
                onClick={onDelete} 
                className="bg-white hover:bg-red-50 p-2 rounded-full shadow-lg transition"
            >
                <Trash2 className="w-4 h-4 text-red-600" />
            </button>
        </div>
    );
};

