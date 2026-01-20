'use client';
import React from 'react';
import { LucideIcon } from 'lucide-react';
import { THEME_COLOR } from '@/lib/constants';

interface FormSectionProps {
    title: string;
    icon?: LucideIcon;
    children: React.ReactNode;
    className?: string;
    headerClassName?: string;
}

export const FormSection: React.FC<FormSectionProps> = ({
    title,
    icon: Icon,
    children,
    className = '',
    headerClassName = ''
}) => {
    return (
        <div className={`bg-white p-6 md:p-8 rounded-xl shadow-2xl border border-gray-200 mb-8 animate-in fade-in zoom-in duration-300 ${className}`}>
            <h3
                className={`text-2xl font-bold mb-6 border-b pb-2 flex items-center gap-2 ${headerClassName}`}
                style={{ color: THEME_COLOR }}
            >
                {Icon && <Icon className="w-6 h-6" />}
                {title}
            </h3>
            {children}
        </div>
    );
};

