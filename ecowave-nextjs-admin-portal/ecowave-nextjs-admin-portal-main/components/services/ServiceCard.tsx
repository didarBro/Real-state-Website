import React from 'react';
import { Edit, Trash2, Star } from 'lucide-react';
import { Service } from './types';

interface ServiceCardProps {
  service: Service;
  onEdit: (service: Service) => void;
  onDelete: () => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onEdit, onDelete }) => {
  // Construct proper image URL
  const getImageUrl = () => {
    const image = service?.hero?.image;
    if (!image || image === '' || image === 'uploaded') return '';

    // If it's already a full URL, return as is
    if (image.startsWith('http')) return image;

    // Construct URL with API base
    const baseUrl = process.env.NEXT_PUBLIC_IMG_API_URL || 'http://localhost:5000';
    const imagePath = image.startsWith('/') ? image : `/${image}`;
    return `${baseUrl}${imagePath}`;
  };

  const imageUrl = getImageUrl();

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col h-full">
      <div className="relative h-48 overflow-hidden bg-gray-200">
        {imageUrl ? (
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
            style={{
              backgroundImage: `url('${imageUrl}')`,
              // backgroundImage: `url('${ service?.hero?.image}')`,
            }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="text-xl font-bold text-gray-800 flex-1">
            {service.hero?.title}
          </h3>
          {String(service?.feature) === 'true' && (
            <div title="Featured Service">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400 flex-shrink-0" />
            </div>
          )}
        </div>
        <p className="text-gray-600 text-sm mt-3 mb-4 line-clamp-3">
          {service.hero?.description}
        </p>
        <div className="mt-auto pt-4 border-t border-gray-200 flex justify-end items-center">
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit(service)}
              className="p-2 text-gray-500 hover:bg-yellow-500 hover:text-white rounded-lg transition"
              title="Edit service"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button
              onClick={onDelete}
              className="p-2 text-gray-500 hover:bg-red-500 hover:text-white rounded-lg transition"
              title="Delete service"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

