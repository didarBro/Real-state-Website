'use client';
import React from 'react';
import { Upload } from 'lucide-react';
import { THEME_STYLE } from '@/lib/constants';

interface HeroImageUploadProps {
    backgroundImage?: string;
    heroImage: File | null;
    onImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const HeroImageUpload: React.FC<HeroImageUploadProps> = ({ 
    backgroundImage, 
    heroImage, 
    onImageChange 
}) => {

    console.log("🚀 HeroImageUpload backgroundImage:", backgroundImage);
    return (
        <div className="mb-6">
            <h4 className="text-lg font-semibold text-gray-700 mb-3 border-b pb-2">Hero Image</h4>
            {backgroundImage && (
                <div className="w-full h-40 bg-gray-100 rounded-lg overflow-hidden border-2 border-dashed border-gray-300 relative mb-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={backgroundImage} alt="Preview" className="w-full h-full object-cover" />
                </div>
            )}
            <label className="cursor-pointer text-white font-semibold py-2 px-4 rounded-lg shadow transition flex items-center text-sm hover:opacity-90 w-fit" style={THEME_STYLE}>
                <Upload className="w-4 h-4 mr-2" /> {heroImage ? 'Change Hero Image' : 'Upload Hero Image'}
                <input type="file" className="hidden" accept="image/*" onChange={onImageChange} />
            </label>
            {heroImage && <p className="mt-2 text-xs text-green-600 font-medium">Selected: {heroImage.name}</p>}
        </div>
    );
};

