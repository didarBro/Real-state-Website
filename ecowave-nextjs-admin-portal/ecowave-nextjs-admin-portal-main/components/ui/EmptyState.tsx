'use client';
import React from 'react';
import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
    icon: LucideIcon;
    title: string;
    description: string;
    actionLabel?: string;
    onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ 
    icon: Icon, 
    title, 
    description,
    actionLabel,
    onAction
}) => {
    return (
        <div className="text-center p-12 bg-white rounded-xl shadow-lg border-2 border-dashed border-gray-200">
            <Icon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-lg font-semibold text-gray-700">{title}</p>
            <p className="text-sm text-gray-500">{description}</p>
            {actionLabel && onAction && (
                <button
                    onClick={onAction}
                    className="mt-4 px-6 py-2 bg-[#3DB246] text-white font-semibold rounded-lg shadow-md hover:bg-green-600 transition"
                >
                    {actionLabel}
                </button>
            )}
        </div>
    );
};

