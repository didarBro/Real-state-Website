'use client';
import React, { ChangeEvent } from 'react';
import { LucideIcon, Plus } from 'lucide-react';
import { THEME_STYLE } from '@/lib/constants';

interface FormSelectProps {
    icon: LucideIcon;
    label: string;
    name: string;
    value: string;
    onChange: (e: ChangeEvent<HTMLSelectElement | HTMLInputElement>) => void;
    options: Array<{ id: string; name: string } | { value: string; label: string }>;
    allowCustomInput?: boolean;
    onAddNew?: () => void;
    className?: string;
}

export const FormSelect: React.FC<FormSelectProps> = ({
    icon: Icon,
    label,
    name,
    value,
    onChange,
    options,
    allowCustomInput = false,
    onAddNew,
    className = ""
}) => {
    if (allowCustomInput) {
        return (
            <div className={`flex gap-2 items-end ${className}`}>
                <div className="flex-1 relative">
                    <input
                        list={`${name}-datalist`}
                        id={name}
                        name={name}
                        value={value}
                        onChange={onChange}
                        className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-green-500 peer"
                        placeholder=" "
                    />
                    <datalist id={`${name}-datalist`}>
                        {options.map((opt) => {
                            const optValue = 'name' in opt ? opt.name : opt.value;
                            const optKey = 'id' in opt ? opt.id : opt.value;
                            return <option key={optKey} value={optValue} />;
                        })}
                    </datalist>
                    <label
                        htmlFor={name}
                        className="pointer-events-none absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-left peer-focus:start-0 peer-focus:text-green-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                    >
                        <Icon className="w-4 h-4 inline mr-1" />
                        {label}
                    </label>
                </div>
                {onAddNew && (
                    <button
                        type="button"
                        onClick={onAddNew}
                        className="px-3 py-1.5 text-xs font-semibold text-white rounded-lg transition hover:opacity-90 flex items-center gap-1"
                        style={THEME_STYLE}
                    >
                        <Plus className="w-3 h-3" /> Add Type
                    </button>
                )}
            </div>
        );
    }

    return (
        <div className={`flex gap-2 items-end ${className}`}>
            <div className="flex-1 relative">
                <select
                    id={name}
                    name={name}
                    value={value}
                    onChange={onChange}
                    className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-green-500 peer"
                >
                    <option value="">Select {label}</option>
                    {options.map((opt) => {
                        const optValue = 'name' in opt ? opt.name : opt.value;
                        const optLabel = 'name' in opt ? opt.name : opt.label;
                        const optKey = 'id' in opt ? opt.id : opt.value;
                        return (
                            <option key={optKey} value={optValue}>
                                {optLabel}
                            </option>
                        );
                    })}
                </select>
                <label
                    htmlFor={name}
                    className="pointer-events-none absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-left peer-focus:start-0 peer-focus:text-green-600"
                >
                    <Icon className="w-4 h-4 inline mr-1" />
                    {label}
                </label>
            </div>
            {onAddNew && (
                <button
                    type="button"
                    onClick={onAddNew}
                    className="px-3 py-1.5 text-xs font-semibold text-white rounded-lg transition hover:opacity-90 flex items-center gap-1"
                    style={THEME_STYLE}
                >
                    <Plus className="w-3 h-3" /> Add Type
                </button>
            )}
        </div>
    );
};

