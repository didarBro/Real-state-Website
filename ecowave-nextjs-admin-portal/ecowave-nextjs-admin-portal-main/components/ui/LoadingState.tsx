'use client';
import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
    message?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({ message = 'Loading...' }) => {
    return (
        <div className="flex items-center justify-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-[#3DB246]" />
            <span className="ml-4 text-gray-600 text-lg">{message}</span>
        </div>
    );
};

