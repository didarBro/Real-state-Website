import React from 'react';
import { Layers } from 'lucide-react';
import { ServiceFormData, Service } from '../types';
import { THEME_COLOR } from '@/lib/constants';

interface PhilosophySectionProps {
  formData: ServiceFormData | Service;
  onPhilosophyChange: (field: string, value: string) => void;
  touchedFields?: Set<string>;
  setTouchedFields?: (fields: Set<string> | ((prev: Set<string>) => Set<string>)) => void;
  hasAttemptedSubmit?: boolean;
}

export const PhilosophySection: React.FC<PhilosophySectionProps> = ({
  formData,
  onPhilosophyChange,
  touchedFields = new Set(),
  setTouchedFields,
  hasAttemptedSubmit = false,
}) => {
  const showError = (field: string) => {
    return hasAttemptedSubmit || touchedFields.has(field);
  };

  const handleBlur = (field: string) => {
    if (setTouchedFields) {
      setTouchedFields((prev) => new Set(prev).add(field));
    }
  };
  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl border border-gray-200 mb-8 animate-in fade-in zoom-in duration-300">
      <h3
        className="text-2xl font-bold mb-6 border-b pb-2 flex items-center gap-2"
        style={{ color: THEME_COLOR }}
      >
        <Layers className="w-6 h-6" /> Our Philosophy
      </h3>
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative group">
            <input
              type="text"
              value={formData.philosophy?.sectionLabel || ""}
              onChange={(e) =>
                onPhilosophyChange("sectionLabel", e.target.value)
              }
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-green-500 peer"
              placeholder=" "
            />
            <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-focus:text-green-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
              Section Label
            </label>
          </div>
          <div className="relative group">
            <input
              type="text"
              value={formData.philosophy?.title || ""}
              onChange={(e) => onPhilosophyChange("title", e.target.value)}
              onBlur={() => handleBlur("philosophyTitle")}
              className={`block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 peer ${
                showError("philosophyTitle") && (!formData.philosophy?.title || formData.philosophy.title.trim() === "")
                  ? "border-red-300 focus:border-red-500"
                  : "border-gray-300 focus:border-green-500"
              }`}
              placeholder=" "
              required
            />
            <label className={`absolute text-sm duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-focus:scale-75 peer-focus:-translate-y-6 ${
              showError("philosophyTitle") && (!formData.philosophy?.title || formData.philosophy.title.trim() === "")
                ? "text-red-500 peer-focus:text-red-600"
                : "text-gray-500 peer-focus:text-green-600"
            } peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0`}>
              Philosophy Title <span className="text-red-500">*</span>
            </label>
            {showError("philosophyTitle") && (!formData.philosophy?.title || formData.philosophy.title.trim() === "") && (
              <p className="text-red-500 text-xs mt-1">Philosophy Title is required</p>
            )}
          </div>
        </div>
        <div className="relative group">
          <textarea
            value={formData.philosophy?.description || ""}
            onChange={(e) =>
              onPhilosophyChange("description", e.target.value)
            }
            onBlur={() => handleBlur("philosophyDescription")}
            rows={3}
            className={`block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 peer resize-none ${
              showError("philosophyDescription") && (!formData.philosophy?.description || formData.philosophy.description.trim() === "")
                ? "border-red-300 focus:border-red-500"
                : "border-gray-300 focus:border-green-500"
            }`}
            placeholder=" "
            required
          />
          <label className={`absolute text-sm duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-focus:scale-75 peer-focus:-translate-y-6 ${
            showError("philosophyDescription") && (!formData.philosophy?.description || formData.philosophy.description.trim() === "")
              ? "text-red-500 peer-focus:text-red-600"
              : "text-gray-500 peer-focus:text-green-600"
          } peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0`}>
            Philosophy Description <span className="text-red-500">*</span>
          </label>
          {showError("philosophyDescription") && (!formData.philosophy?.description || formData.philosophy.description.trim() === "") && (
            <p className="text-red-500 text-xs mt-1">Philosophy Description is required</p>
          )}
        </div>
      </div>
    </div>
  );
};

