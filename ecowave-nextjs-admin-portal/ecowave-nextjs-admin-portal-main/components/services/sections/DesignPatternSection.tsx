import React from 'react';
import { Layers, Plus, Trash2, Clock, X } from 'lucide-react';
import { ServiceFormData, Service } from '../types';
import { THEME_COLOR } from '@/lib/constants';

interface DesignPatternSectionProps {
  formData: ServiceFormData | Service;
  designPatternImages: File[];
  onDesignPatternChange: (field: string, value: unknown) => void;
  onDesignPatternImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onDesignPatternImageRemove: (index: number) => void;
  onDesignPatternExistingImageRemove?: (imageToRemove: string) => void;
  addPattern: () => void;
  removePattern: (idx: number) => void;
  onPatternFieldChange: (idx: number, field: string, value: string) => void;
}

export const DesignPatternSection: React.FC<DesignPatternSectionProps> = ({
  formData,
  designPatternImages,
  onDesignPatternChange,
  onDesignPatternImageChange,
  onDesignPatternImageRemove,
  onDesignPatternExistingImageRemove,
  addPattern,
  removePattern,
  onPatternFieldChange,
}) => {
  const totalImages = designPatternImages.length + formData.designPattern.images.filter((img: string) => img && img !== "uploaded").length;
  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl border border-gray-200 mb-8 animate-in fade-in zoom-in duration-300">
      <h3
        className="text-2xl font-bold mb-6 border-b pb-2 flex items-center gap-2"
        style={{ color: THEME_COLOR }}
      >
        <Layers className="w-6 h-6" /> Design Pattern
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-10">
        <div>
          <div className="flex justify-between items-center mb-4">
            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                Pattern Gallery ({totalImages}/2 images)
              </h4>
              {designPatternImages.length > 0 && (
                <span className="text-green-600 text-[10px]">
                  ✓ {designPatternImages.length} new file(s) selected
                </span>
              )}
              {totalImages < 2 && (
                <p className="text-red-500 text-[10px] mt-1">⚠ Minimum 2 images required</p>
              )}
              {totalImages >= 2 && (
                <p className="text-green-600 text-[10px] mt-1">✓ Valid (2/2 images)</p>
              )}
            </div>
            <div className="flex gap-2">
              <label className="cursor-pointer text-green-600 bg-green-50 px-3 py-1 rounded-full text-[10px] font-black border border-green-200 hover:bg-green-100 transition">
                ADD IMAGE +
                <input
                  type="file"
                  className="hidden"
                  multiple
                  accept="image/*"
                  onChange={onDesignPatternImageChange}
                />
              </label>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 p-3 bg-gray-50 rounded-xl min-h-[100px]">
            {designPatternImages.map((file: File, idx: number) => (
              <div key={idx} className="relative h-20 group">
                <img
                  src={URL.createObjectURL(file)}
                  alt={`Design pattern image ${idx + 1}`}
                  className="w-full h-full object-cover rounded-md border"
                />
                <button
                  type="button"
                  onClick={() => onDesignPatternImageRemove(idx)}
                  className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            {formData.designPattern.images
              .filter((img: string) => img && img !== "uploaded")
              .map((img: string, idx: number) => (
                <div key={`existing-${idx}`} className="relative h-20 group">
                  <img
                    src={`${process.env.NEXT_PUBLIC_IMG_API_URL || 'http://localhost:5000'}${img}`}
                    alt={`Existing design pattern image ${idx + 1}`}
                    className="w-full h-full object-cover rounded-md border"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (onDesignPatternExistingImageRemove) {
                        onDesignPatternExistingImageRemove(img);
                      } else {
                        const newImgs = formData.designPattern.images.filter(
                          (i: string) => i !== img
                        );
                        onDesignPatternChange("images", newImgs);
                      }
                    }}
                    className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
          </div>
        </div>
        <div className="relative pt-6">
          <input
            type="number"
            min="0"
            value={formData.designPattern.clientCount}
            onChange={(e) =>
              onDesignPatternChange("clientCount", e.target.value)
            }
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-green-500 peer"
            placeholder=" "
          />
          <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-focus:text-green-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
            Client Count
          </label>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">
            Dynamic Patterns
          </h4>
          <button
            type="button"
            onClick={addPattern}
            className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-lg font-bold hover:bg-green-100 transition border border-green-200 text-xs"
          >
            <Plus className="w-3 h-3" /> Add Pattern
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {formData.designPattern.patterns.map((ptn: { title: string; description: string; duration: string }, idx: number) => (
            <div
              key={idx}
              className="p-4 bg-gray-50 rounded-lg border border-gray-100 relative group"
            >
              <button
                type="button"
                onClick={() => removePattern(idx)}
                className="absolute top-2 right-2 text-gray-300 hover:text-red-500 transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Title"
                  value={ptn.title}
                  onChange={(e) =>
                    onPatternFieldChange(idx, "title", e.target.value)
                  }
                  className="w-full bg-white border rounded px-3 py-1.5 text-sm outline-none"
                />
                <textarea
                  placeholder="Description"
                  value={ptn.description}
                  onChange={(e) =>
                    onPatternFieldChange(idx, "description", e.target.value)
                  }
                  rows={2}
                  className="w-full bg-white border rounded px-3 py-1.5 text-sm outline-none resize-none"
                />
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Duration"
                    value={ptn.duration}
                    onChange={(e) =>
                      onPatternFieldChange(idx, "duration", e.target.value)
                    }
                    className="w-full bg-white border rounded px-3 py-1.5 text-sm outline-none"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

