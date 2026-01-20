'use client';
import React, { ChangeEvent } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';
import { THEME_STYLE, API_BASE_URL } from '@/lib/constants';

interface ImageUploadProps {
    label?: string;
    name: string;
    value?: string | File | null;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    onRemove?: () => void;
    preview?: string | null;
    accept?: string;
    className?: string;
    showPreview?: boolean;
    imageClassName?: string;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
    label,
    name,
    value,
    onChange,
    onRemove,
    preview,
    accept = 'image/*',
    className = '',
    showPreview = true,
    imageClassName = ''
}) => {
    const getPreviewUrl = () => {
        if (preview) return preview;
        if (value instanceof File) return URL.createObjectURL(value);
        if (typeof value === 'string' && value) {
            if (value.startsWith('http://') || value.startsWith('https://')) return value;
            return `${API_BASE_URL}${value.startsWith('/') ? value : `/${value}`}`;
        }
        return null;
    };

    const previewUrl = getPreviewUrl();

    return (
        <div className={className}>
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    {label}
                </label>
            )}
            
            {showPreview && previewUrl && (
                <div className="mb-4">
                    <div className="relative inline-block">
                        <img
                            src={previewUrl}
                            alt="Preview"
                            className={`max-w-full h-auto rounded-lg border-2 border-gray-200 shadow-md ${imageClassName}`}
                        />
                        {onRemove && (
                            <button
                                type="button"
                                onClick={onRemove}
                                className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 transition shadow-lg"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </div>
            )}

            <div className="flex items-center gap-4">
                <label
                    className="cursor-pointer text-white font-semibold py-2 px-4 rounded-lg shadow transition flex items-center text-sm hover:opacity-90"
                    style={THEME_STYLE}
                >
                    <Upload className="w-4 h-4 mr-2" />
                    {previewUrl ? 'Change Image' : 'Upload Image'}
                    <input
                        type="file"
                        name={name}
                        accept={accept}
                        onChange={onChange}
                        className="hidden"
                    />
                </label>
                
                {!showPreview && previewUrl && onRemove && (
                    <button
                        type="button"
                        onClick={onRemove}
                        className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition text-sm"
                    >
                        Remove Image
                    </button>
                )}
            </div>

            {value instanceof File && (
                <p className="mt-2 text-xs text-green-600 font-medium">
                    Selected: {value.name}
                </p>
            )}
        </div>
    );
};

interface ImagePreviewProps {
    src: string | null;
    alt?: string;
    className?: string;
    fallbackIcon?: React.ReactNode;
    onError?: () => void;
}

export const ImagePreview: React.FC<ImagePreviewProps> = ({
    src,
    alt = 'Preview',
    className = 'w-full h-full object-cover',
    fallbackIcon,
    onError
}) => {
    if (!src) {
        return (
            <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-lg border-2 border-dashed border-gray-300">
                {fallbackIcon || <ImageIcon className="w-8 h-8 text-gray-400" />}
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            className={className}
            onError={(e) => {
                if (onError) onError();
                else {
                    e.currentTarget.src = 'https://via.placeholder.com/150/CCCCCC/FFFFFF?text=No+Image';
                }
            }}
        />
    );
};

