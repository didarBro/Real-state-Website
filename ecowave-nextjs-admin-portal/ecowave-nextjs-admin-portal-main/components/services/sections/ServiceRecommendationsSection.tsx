import React from 'react';
import { CheckSquare, Square } from 'lucide-react';
import { ServiceFormData, Service, AVAILABLE_SERVICES } from '../types';
import { THEME_COLOR } from '@/lib/constants';

interface ServiceRecommendationsSectionProps {
  formData: ServiceFormData | Service;
  toggleServiceSlug: (slug: string) => void;
}

export const ServiceRecommendationsSection: React.FC<ServiceRecommendationsSectionProps> = ({
  formData,
  toggleServiceSlug,
}) => {
  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl border border-gray-200 mb-8 animate-in fade-in zoom-in duration-300">
      <h3
        className="text-2xl font-bold mb-6 border-b pb-2 flex items-center gap-2"
        style={{ color: THEME_COLOR }}
      >
        <CheckSquare className="w-6 h-6" /> Service Recommendations
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {AVAILABLE_SERVICES.map((service) => {
          const isChecked = formData.serviceSlugs?.includes(service.value);
          return (
            <div
              key={service.value}
              onClick={() => toggleServiceSlug(service.value)}
              className={`cursor-pointer flex items-center p-3 rounded-lg border-2 transition-all duration-200 ${
                isChecked
                  ? "border-green-500 bg-green-50 shadow-inner"
                  : "border-gray-100 bg-gray-50 hover:border-gray-300"
              }`}
            >
              <div className="mr-3">
                {isChecked ? (
                  <CheckSquare className="w-5 h-5 text-green-600" />
                ) : (
                  <Square className="w-5 h-5 text-gray-300" />
                )}
              </div>
              <span
                className={`text-xs font-bold uppercase tracking-tighter ${
                  isChecked ? "text-green-700" : "text-gray-500"
                }`}
              >
                {service.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

