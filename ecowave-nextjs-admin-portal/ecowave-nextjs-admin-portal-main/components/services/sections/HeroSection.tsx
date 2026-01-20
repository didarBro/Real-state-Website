import React from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';
import { ServiceFormData, Service } from '../types';
import { THEME_COLOR, THEME_STYLE } from '@/lib/constants';

interface HeroSectionProps {
  formData: ServiceFormData | Service;
  imageFile: File | null;
  onHeroChange: (field: string, value: string) => void;
  onImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFeaturedChange?: (value: boolean) => void;
  touchedFields?: Set<string>;
  setTouchedFields?: (fields: Set<string> | ((prev: Set<string>) => Set<string>)) => void;
  hasAttemptedSubmit?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  formData,
  imageFile,
  onHeroChange,
  onImageChange,
  onFeaturedChange,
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
        className="text-2xl font-bold mb-6 border-b pb-2"
        style={{ color: THEME_COLOR }}
      >
        Hero Section
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
        <div className="md:col-span-1">
          <div className="relative w-full mb-6 group">
            <input
              type="text"
              value={formData.hero?.title || ""}
              onChange={(e) => onHeroChange("title", e.target.value)}
              onBlur={() => handleBlur("heroTitle")}
              className={`block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 peer ${
                showError("heroTitle") && (!formData.hero?.title || formData.hero.title.trim() === "")
                  ? "border-red-300 focus:border-red-500"
                  : "border-gray-300 focus:border-green-500"
              }`}
              placeholder=" "
              required
            />
            <label className={`absolute text-sm duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-focus:scale-75 peer-focus:-translate-y-6 ${
              showError("heroTitle") && (!formData.hero?.title || formData.hero.title.trim() === "")
                ? "text-red-500 peer-focus:text-red-600"
                : "text-gray-500 peer-focus:text-green-600"
            } peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0`}>
              Service Title <span className="text-red-500">*</span>
            </label>
            {showError("heroTitle") && (!formData.hero?.title || formData.hero.title.trim() === "") && (
              <p className="text-red-500 text-xs mt-1">Service Title is required</p>
            )}
          </div>
          <div className="relative w-full mb-6 group">
            <textarea
              value={formData.hero?.description || ""}
              onChange={(e) => onHeroChange("description", e.target.value)}
              onBlur={() => handleBlur("heroDescription")}
              rows={3}
              className={`block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 peer resize-none ${
                showError("heroDescription") && (!formData.hero?.description || formData.hero.description.trim() === "")
                  ? "border-red-300 focus:border-red-500"
                  : "border-gray-300 focus:border-green-500"
              }`}
              placeholder=" "
              required
            />
            <label className={`absolute text-sm duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-focus:scale-75 peer-focus:-translate-y-6 ${
              showError("heroDescription") && (!formData.hero?.description || formData.hero.description.trim() === "")
                ? "text-red-500 peer-focus:text-red-600"
                : "text-gray-500 peer-focus:text-green-600"
            } peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0`}>
              Description <span className="text-red-500">*</span>
            </label>
            {showError("heroDescription") && (!formData.hero?.description || formData.hero.description.trim() === "") && (
              <p className="text-red-500 text-xs mt-1">Description is required</p>
            )}
          </div>
          <div className="relative w-full mb-6 group">
            <select
              value={(() => {
                const feature = formData.feature;
                if (String(feature).toLowerCase() === "true") {
                  return "true";
                }
                return "false";
              })()}
              onChange={(e) => {
                console.log("🔽 Dropdown changed:", e.target.value);
                onFeaturedChange?.(e.target.value === "true");
              }}
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-green-500 peer"
            >
              <option value="false">No</option>
              <option value="true">Yes</option>
            </select>
            <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-focus:text-green-600">
              Feature Service
            </label>
          </div>
        </div>
        <div className="md:col-span-1">
          <div className="w-full h-48 bg-gray-100 rounded-lg overflow-hidden border-2 border-dashed border-gray-300 mb-4">
            {(() => {
              // If new file is selected, show preview
              if (imageFile) {
                console.log("🖼️ HeroSection: Showing new file preview");
                return (
                  <img
                    src={URL.createObjectURL(imageFile)}
                    alt="Hero image preview"
                    className="w-full h-full object-cover"
                  />
                );
              }
              
              // If existing image exists, show it
              const existingImage = formData.hero?.image;
              console.log("🖼️ HeroSection: Checking existing image:", existingImage);
              console.log("🖼️ HeroSection: formData.hero:", formData.hero);
              
              if (existingImage && existingImage !== "" && existingImage !== "uploaded") {
                let imageUrl = existingImage;
                
                // If it's already a full URL (http/https), use as is
                if (existingImage.startsWith('http://') || existingImage.startsWith('https://')) {
                  imageUrl = existingImage;
                  console.log("🖼️ HeroSection: Using full URL as-is:", imageUrl);
                } else {
                  // Construct URL with base
                  const baseUrl = process.env.NEXT_PUBLIC_IMG_API_URL || 'http://localhost:5000';
                  // Handle both Cloudinary paths (without /) and local paths (with /)
                  const separator = baseUrl.endsWith('/') || existingImage.startsWith('/') ? '' : '/';
                  imageUrl = `${baseUrl}${separator}${existingImage}`;
                  console.log("🖼️ HeroSection: Constructed URL:", imageUrl);
                  console.log("  - Base URL:", baseUrl);
                  console.log("  - Separator:", separator ? '/' : '(none)');
                  console.log("  - Image path:", existingImage);
                }
                
                return (
                  <img
                    src={imageUrl}
                    alt="Hero image"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      console.error("HeroSection: Failed to load image:", imageUrl);
                      // If image fails to load, show placeholder
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent && !parent.querySelector('.image-placeholder')) {
                        const placeholder = document.createElement('div');
                        placeholder.className = 'image-placeholder w-full h-full flex items-center justify-center text-gray-400';
                        placeholder.innerHTML = '<svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>';
                        parent.appendChild(placeholder);
                      }
                    }}
                    onLoad={() => {
                      console.log("✅ HeroSection: Image loaded successfully:", imageUrl);
                    }}
                  />
                );
              }
              
              // Show placeholder if no image
              console.log("🖼️ HeroSection: No image available, showing placeholder");
              return (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <ImageIcon className="w-12 h-12" />
                </div>
              );
            })()}
          </div>
          <label
            className="cursor-pointer text-white font-semibold py-2 px-4 rounded-lg shadow transition inline-flex items-center text-sm"
            style={THEME_STYLE}
          >
            <Upload className="w-4 h-4 mr-2" /> Upload Main Image
            <input type="file" className="hidden" onChange={onImageChange} />
          </label>
        </div>
      </div>
    </div>
  );
};

