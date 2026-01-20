import React, { useEffect, useState } from 'react';
import { FolderKanban, Plus, Trash2, Upload, Image as ImageIcon } from 'lucide-react';
import { ServiceFormData, Service, ServiceProject } from '../types';
import { THEME_COLOR } from '@/lib/constants';

interface ProjectsSectionProps {
  formData: ServiceFormData | Service;
  projectImages: (File | null)[]; // Allow null slots for untouched images
  onProjectChange: (index: number, field: string, value: string) => void;
  onProjectImageChange: (index: number, e: React.ChangeEvent<HTMLInputElement>) => void;
  addProject: () => void;
  removeProject: (index: number) => void;
  touchedFields?: Set<string>;
  setTouchedFields?: React.Dispatch<React.SetStateAction<Set<string>>>;
  hasAttemptedSubmit?: boolean;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  formData,
  projectImages,
  onProjectChange,
  onProjectImageChange,
  addProject,
  removeProject,
  touchedFields = new Set(),
  setTouchedFields,
  hasAttemptedSubmit = false,
}) => {
  const [previews, setPreviews] = useState<Record<number, string>>({});

  // Handle Image Preview URLs and Cleanup
  useEffect(() => {
    const newPreviews: Record<number, string> = {};
    
    projectImages.forEach((file, index) => {
      if (file && file instanceof File) {
        newPreviews[index] = URL.createObjectURL(file);
      }
    });

    setPreviews(newPreviews);

    // Cleanup: Revoke all created URLs when images change or component unmounts
    return () => {
      Object.values(newPreviews).forEach((url) => URL.revokeObjectURL(url));
    };
  }, [projectImages]);

  const projects = formData.projects || [];

  const showError = (field: string) => hasAttemptedSubmit || touchedFields.has(field);

  const handleBlur = (field: string) => {
    setTouchedFields?.((prev) => new Set(prev).add(field));
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl border border-gray-200 mb-8 animate-in fade-in zoom-in duration-300">
      <div className="flex justify-between items-center mb-6 border-b pb-2">
        <h3 className="text-2xl font-bold flex items-center gap-2" style={{ color: THEME_COLOR }}>
          <FolderKanban className="w-6 h-6" /> Projects
        </h3>
        <button
          type="button"
          onClick={addProject}
          className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-lg font-bold hover:bg-green-100 transition border border-green-200 text-xs"
        >
          <Plus className="w-4 h-4" /> Add More Project
        </button>
      </div>

      <div className="space-y-10">
        {projects.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <p>No projects added yet. Click "Add More Project" to get started.</p>
          </div>
        ) : (
          projects.map((project, index) => (
            <ProjectItem
              key={project.id || index}
              index={index}
              project={project}
              previewUrl={previews[index]}
              onProjectChange={onProjectChange}
              onProjectImageChange={onProjectImageChange}
              removeProject={removeProject}
              handleBlur={handleBlur}
              showError={showError}
            />
          ))
        )}
      </div>
    </div>
  );
};

// Sub-component for cleaner code and better performance
const ProjectItem = ({ 
  project, index, previewUrl, onProjectChange, onProjectImageChange, removeProject, handleBlur, showError 
}: any) => {
  const hasTitle = !!project.title?.trim();
  const hasDescription = !!project.description?.trim();
  
  // Logic for showing image errors
  const hasExistingImage = project.image && project.image !== "uploaded";
  const hasImage = !!previewUrl || hasExistingImage;
  const showImageError = showError(`project-${index}-image`) && (hasTitle || hasDescription) && !hasImage;

  // Resolve existing image URL
  const getExistingImageUrl = (path: string) => {
    if (path.startsWith('http')) return path;
    const baseUrl = process.env.NEXT_PUBLIC_IMG_API_URL || 'http://localhost:5000';
    return `${baseUrl}${path.startsWith('/') ? '' : '/'}${path}`;
  };

  return (
    <div className="relative p-6 bg-gray-50 rounded-xl border border-gray-200">
      <button
        type="button"
        onClick={() => removeProject(index)}
        className="absolute -top-3 -right-3 p-2 bg-white text-red-500 rounded-full shadow-lg border border-red-100 hover:bg-red-500 hover:text-white transition z-10"
      >
        <Trash2 className="w-4 h-4" />
      </button>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4">
          <div className={`w-full h-40 bg-white rounded-lg border-2 border-dashed flex items-center justify-center overflow-hidden mb-3 ${
            showImageError ? "border-red-300 bg-red-50" : "border-gray-300"
          }`}>
            {previewUrl ? (
              <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
            ) : hasExistingImage ? (
              <img src={getExistingImageUrl(project.image)} alt="Project" className="w-full h-full object-cover" />
            ) : (
              <ImageIcon className={`w-8 h-8 ${showImageError ? "text-red-300" : "text-gray-300"}`} />
            )}
          </div>

          <label 
            htmlFor={`project-image-${index}`}
            className={`flex items-center justify-center w-full py-2 bg-white border text-[10px] font-bold rounded cursor-pointer hover:bg-gray-50 uppercase tracking-tighter ${
              showImageError ? "border-red-300 text-red-600 bg-red-50" : "border-gray-300 text-gray-600"
            }`}
          >
            <Upload className="w-3 h-3 mr-2" /> Project Image <span className="text-red-500 ml-1">*</span>
            <input
              id={`project-image-${index}`}
              type="file"
              className="hidden"
              accept="image/*"
              onChange={(e) => {
                onProjectImageChange(index, e);
                handleBlur(`project-${index}-image`);
              }}
            />
          </label>
          {showImageError && <p className="text-red-500 text-xs mt-1">Project Image is required</p>}
        </div>

        <div className="md:col-span-8 space-y-6">
          <div className="relative group">
            <input
              type="text"
              value={project.title || ""}
              onChange={(e) => onProjectChange(index, "title", e.target.value)}
              onBlur={() => handleBlur(`project-${index}-title`)}
              className={`block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 peer ${
                showError(`project-${index}-title`) && !hasTitle ? "border-red-300" : "border-gray-300 focus:border-green-500"
              }`}
              placeholder=" "
            />
            <label className="absolute text-sm duration-300 transform -translate-y-6 scale-75 top-3 origin-left peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 text-gray-500">
              Project Title <span className="text-red-500">*</span>
            </label>
          </div>

          <div className="relative group">
            <textarea
              value={project.description || ""}
              onChange={(e) => onProjectChange(index, "description", e.target.value)}
              onBlur={() => handleBlur(`project-${index}-description`)}
              rows={2}
              className={`block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 peer resize-none ${
                showError(`project-${index}-description`) && !hasDescription ? "border-red-300" : "border-gray-300 focus:border-green-500"
              }`}
              placeholder=" "
            />
            <label className="absolute text-sm duration-300 transform -translate-y-6 scale-75 top-3 origin-left peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 text-gray-500">
              Project Description <span className="text-red-500">*</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};