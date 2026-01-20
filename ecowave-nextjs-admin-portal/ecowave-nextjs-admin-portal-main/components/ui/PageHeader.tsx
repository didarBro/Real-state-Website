'use client';
import React from 'react';
import { LucideIcon, Plus } from 'lucide-react';
import { THEME_COLOR, THEME_STYLE } from '@/lib/constants';

interface PageHeaderProps {
    icon: LucideIcon;
    title: string;
    buttonLabel?: string;
    onButtonClick?: () => void;
    buttonDisabled?: boolean;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ 
    icon: Icon, 
    title,
    buttonLabel,
    onButtonClick,
    buttonDisabled = false
}) => {
    return (
        <div className="flex justify-between items-center pb-6 border-b border-gray-200 mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900 flex items-center">
                <Icon className="w-8 h-8 mr-3" style={{ color: THEME_COLOR }} /> 
                {title}
            </h1>
            {buttonLabel && onButtonClick && (
                <button
                    onClick={onButtonClick}
                    disabled={buttonDisabled}
                    className="px-4 py-2 text-white font-semibold rounded-lg shadow-md transition flex items-center disabled:opacity-50"
                    style={THEME_STYLE}
                >
                    <Plus className="w-5 h-5 mr-1" /> {buttonLabel}
                </button>
            )}
        </div>
    );
};

