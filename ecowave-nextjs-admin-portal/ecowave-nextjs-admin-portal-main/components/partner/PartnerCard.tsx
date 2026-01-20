'use client';
import React, { useState } from 'react';
import { Edit, Trash2 } from 'lucide-react';
import { PartnerItem } from './types';

interface PartnerCardProps {
    partner: PartnerItem;
    onEdit: (partner: PartnerItem) => void;
    onDelete: (id: string, apiId?: string) => void;
}

function getImageUrl(imagePath: string): string {
    if (!imagePath) {
        return 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=800';
    }
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
        return imagePath;
    }
    // Use the API base URL (with /api suffix)
    const baseUrl = process.env.NEXT_PUBLIC_IMG_API_URL || 'http://localhost:5000/api';
    const cleanPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
    return `${baseUrl}${cleanPath}`;
}

export const PartnerCard: React.FC<PartnerCardProps> = React.memo(function PartnerCard({ partner, onEdit, onDelete }) {
    const [imageError, setImageError] = useState(false);

    const handleImageError = () => {
        if (!imageError) {
            console.error('Image failed to load:', partner.image);
            setImageError(true);
        }
    };

    const resolvedImage = partner.image ? getImageUrl(partner.image) : '';

    return (
        <div className="relative overflow-hidden rounded-xl shadow-lg bg-white border border-gray-100 transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl group">
            {/* Image Section */}
            <div className="relative h-48 overflow-hidden bg-gray-100">
                <img
                    src={resolvedImage}
                    alt={partner.title}
                    onError={handleImageError}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Content Section */}
            <div className="p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-3 line-clamp-2">{partner.title}</h3>
                
                <div className="flex justify-end space-x-2 pt-3 border-t border-gray-100">
                    <button 
                        onClick={() => onEdit(partner)} 
                        className="p-2 text-gray-500 hover:text-yellow-600 hover:bg-yellow-50 rounded-full transition" 
                        title="Edit"
                    >
                        <Edit className="w-5 h-5" />
                    </button>
                    <button 
                        onClick={() => onDelete(partner.id, partner._apiId)} 
                        className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition" 
                        title="Delete"
                    >
                        <Trash2 className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
});

