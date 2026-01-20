'use client';
import React, { ChangeEvent } from 'react';
import { LucideIcon } from 'lucide-react';

interface FormInputProps {
    icon: LucideIcon;
    label: string;
    name: string;
    value: string | number;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    type?: string;
    placeholder?: string;
    className?: string;
}

export const FormInput: React.FC<FormInputProps> = ({ 
    icon: Icon, 
    label, 
    name, 
    value, 
    onChange, 
    type = "text",
    placeholder = " ",
    className = ""
}) => (
    <div className={`relative w-full group ${className}`}>
        <input
            type={type}
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-green-500 peer"
            placeholder={placeholder}
        />
        <label 
            htmlFor={name}
            className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-focus:text-green-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
        >
            <Icon className="w-4 h-4 inline mr-1" />
            {label}
        </label>
    </div>
);

interface FormTextareaProps {
    icon: LucideIcon;
    label: string;
    name: string;
    value: string;
    onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
    rows?: number;
    className?: string;
}

export const FormTextarea: React.FC<FormTextareaProps> = ({
    icon: Icon,
    label,
    name,
    value,
    onChange,
    rows = 4,
    className = ""
}) => (
    <div className={`relative w-full group ${className}`}>
        <textarea
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            rows={rows}
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-green-500 peer resize-none"
            placeholder=" "
        />
        <label 
            htmlFor={name}
            className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-focus:text-green-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
        >
            <Icon className="w-4 h-4 inline mr-1" />
            {label}
        </label>
    </div>
);

