"use client";
import React, { useState, useCallback, useEffect } from "react";
import {
  Save,
  Loader2,
  X,
  ArrowLeft,
  FolderKanban,
} from "lucide-react";
import { postData, updateData, deleteData } from "@/services/userService";
import { 
  NotificationContainer, 
  DeleteConfirmationModal, 
  LoadingState, 
  EmptyState, 
  PageHeader
} from '@/components/ui';
import { Service, ServiceFormData, DeleteConfirmation, INITIAL_FORM_STATE } from '@/components/services/types';
import { THEME_STYLE } from '@/lib/constants';
import { Notification } from '@/components/ui/NotificationToast';
import { ServiceCard } from '@/components/services/ServiceCard';
import { ServiceForm } from '@/components/services/ServiceForm';
import { useServices } from '@/components/services/hooks/useServices';
import { buildServiceFormData } from '@/components/services/utils/buildFormData';

export default function ServicesManager() {
  const { services, isFetchingServices, fetchServices } = useServices();
  const [view, setView] = useState<"list" | "add" | "edit">("list");
  const [isLoading, setIsLoading] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [formData, setFormData] = useState<ServiceFormData | Service>(INITIAL_FORM_STATE);
  const [projectImages, setProjectImages] = useState<(File | null)[]>([]);
  const [designPatternImages, setDesignPatternImages] = useState<File[]>([]);
  const [deleteConfirmation, setDeleteConfirmation] = useState<DeleteConfirmation>({ show: false, service: null });
  const [touchedFields, setTouchedFields] = useState<Set<string>>(new Set());
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);

  // Fetch services on component mount
  useEffect(() => {
    fetchServices().catch(() => addNotification("Failed to load services", "error"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // DEBUG: Monitor designPatternImages state changes
  useEffect(() => {
    console.log("🔄 designPatternImages state changed:", designPatternImages);
    console.log("🔄 Number of files:", designPatternImages.length);
    if (designPatternImages.length > 0) {
      designPatternImages.forEach((file, i) => {
        console.log(`  File ${i}:`, file.name, file.size, "bytes");
      });
    }
  }, [designPatternImages]);

  const addNotification = (message: string, type: "success" | "error") => {
    setNotifications((prev) => [...prev, { id: Date.now(), message, type }]);
  };

  const handleDeleteService = (service: Service) => {
    // Show confirmation modal
    setDeleteConfirmation({ show: true, service });
  };

  const confirmDelete = async () => {
    const service = deleteConfirmation.service;
    if (!service) return;

    const serviceName = service.hero?.title || "this service";
    
    try {
      console.log("🗑️ Deleting service:", service.slug);
      await deleteData(`/services/${service.slug}`);
      
      addNotification(`Successfully deleted "${serviceName}"`, "success");
      
      // Close modal
      setDeleteConfirmation({ show: false, service: null });
      
      // Refresh the services list
      await fetchServices();
    } catch (error: unknown) {
      console.error("Error deleting service:", error);
      const apiError = error as { response?: { data?: { message?: string } }; message?: string };
      const errorMessage = apiError?.response?.data?.message || apiError?.message || "Failed to delete service";
      addNotification(`${errorMessage}`, "error");
      
      // Close modal even on error
      setDeleteConfirmation({ show: false, service: null });
    }
  };

  const cancelDelete = () => {
    setDeleteConfirmation({ show: false, service: null });
  };

  const removeNotification = useCallback((id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const handleHeroChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      hero: { ...prev.hero, [field]: value },
    } as ServiceFormData | Service));
  };

  const handleFeaturedChange = (value: boolean) => {
    console.log("⭐ Feature changed to:", value);
    setFormData((prev) => ({
      ...prev,
      feature: value,
    } as ServiceFormData | Service));
  };

  const toggleServiceSlug = (slug: string) => {
    setFormData((prev) => {
      const currentSlugs = [...(prev.serviceSlugs || [])];
      const index = currentSlugs.indexOf(slug);
      if (index > -1) currentSlugs.splice(index, 1);
      else currentSlugs.push(slug);
      return { ...prev, serviceSlugs: currentSlugs } as ServiceFormData | Service;
    });
  };

  const handleNestedChange = (category: string, field: string, value: string | number) => {
    setFormData((prev) => {
      const stats = { ...prev.stats };
      if (category === 'interiorProjects' || category === 'designAwards') {
        stats[category] = { ...stats[category], [field]: value };
      } else if (category === 'clientSatisfaction') {
        stats.clientSatisfaction = { ...stats.clientSatisfaction, [field]: value };
      }
      return { ...prev, stats } as ServiceFormData | Service;
    });
  };

  const handlePhilosophyChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      philosophy: { ...prev.philosophy, [field]: value },
    } as ServiceFormData | Service));
  };

  const addProject = () =>
    setFormData((prev) => ({
      ...prev,
      projects: [...prev.projects, { title: "", description: "", image: "" }],
    } as ServiceFormData | Service));
  // Keep projectImages array in sync with projects length
  useEffect(() => {
    // Ensure projectImages has an entry for each project
    setProjectImages((prev) => {
      const needed = (formData.projects || []).length;
      if (prev.length === needed) return prev;
      const next = [...prev];
      while (next.length < needed) next.push(null);
      if (next.length > needed) next.length = needed;
      return next;
    });
  }, [formData.projects]);
  
  const removeProject = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i: number) => i !== index),
    } as ServiceFormData | Service));
    setProjectImages((prev) => prev.filter((_, i) => i !== index));
  };
  const onProjectChange = (index: number, field: string, value: string) =>
    setFormData((prev) => {
      const n = [...prev.projects];
      n[index] = { ...n[index], [field]: value };
      return { ...prev, projects: n } as ServiceFormData | Service;
    });
  const onProjectImageChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      console.log(`⚠️ No file selected for project ${index}`);
      return;
    }
    
    console.log(`📸 Project ${index} - File selected:`, {
      name: file.name,
      size: file.size,
      type: file.type
    });

    setProjectImages((prev) => {
      const next = [...prev];
      next[index] = file;
      console.log(`✅ Updated projectImages array, length: ${next.length}, index ${index} set`);
      return next;
    });

    // backend requires image field → keep string placeholder
    setFormData((prev) => {
      const projects = [...prev.projects];
      projects[index] = {
        ...projects[index],
        image: "uploaded",
      };
      return { ...prev, projects } as ServiceFormData | Service;
    });
  };

  const handleDesignPatternChange = (field: string, value: unknown) =>
    setFormData((prev) => ({
      ...prev,
      designPattern: { ...prev.designPattern, [field]: value },
    } as ServiceFormData | Service));

  const handleDesignPatternImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []) as File[];
    console.log("🖼️ Files selected:", files.length, files);
    
    if (files.length === 0) {
      console.warn("⚠️ No files selected!");
      return;
    }
    
    // Calculate current total images (new files + existing images)
    const existingImagesCount = (formData.designPattern.images || []).filter(
      (img: string) => img && img !== "uploaded"
    ).length;
    const currentNewFilesCount = designPatternImages.length;
    const totalCurrentImages = existingImagesCount + currentNewFilesCount;
    
    // Calculate how many files we can add (max 2 total)
    const maxAllowed = 2;
    const remainingSlots = maxAllowed - totalCurrentImages;
    
    if (remainingSlots <= 0) {
      addNotification("Maximum 2 images allowed in Design Pattern section", "error");
      e.target.value = "";
      return;
    }
    
    // Only add files up to the limit
    const filesToAdd = files.slice(0, remainingSlots);
    if (files.length > remainingSlots) {
      addNotification(`Only ${remainingSlots} more image(s) can be added (max 2 total)`, "error");
    }
    
    setDesignPatternImages((prev) => {
      const updated = [...prev, ...filesToAdd];
      console.log("🖼️ Updated designPatternImages state:", updated);
      console.log("🖼️ Total files now:", updated.length);
      return updated;
    });
    
    // Don't clear the input value immediately - it might interfere
    setTimeout(() => {
      e.target.value = "";
    }, 100);
  };

  const handleDesignPatternImageRemove = (index: number) => {
    // Allow removal freely during editing - validation happens at save time
    setDesignPatternImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleDesignPatternExistingImageRemove = (imageToRemove: string) => {
    // Allow removal freely during editing - validation happens at save time
    const newImgs = formData.designPattern.images.filter(
      (i: string) => i !== imageToRemove
    );
    handleDesignPatternChange("images", newImgs);
  };

  const addPattern = () =>
    setFormData((prev) => ({
      ...prev,
      designPattern: {
        ...prev.designPattern,
        patterns: [
          ...prev.designPattern.patterns,
          { title: "", description: "", duration: "" },
        ],
      },
    } as ServiceFormData | Service));
  const removePattern = (idx: number) =>
    setFormData((prev) => ({
      ...prev,
      designPattern: {
        ...prev.designPattern,
        patterns: prev.designPattern.patterns.filter(
          (_: unknown, i: number) => i !== idx
        ),
      },
    } as ServiceFormData | Service));
  const onPatternFieldChange = (idx: number, field: string, value: string) =>
    setFormData((prev) => {
      const n = [...prev.designPattern.patterns];
      n[idx] = { ...n[idx], [field]: value };
      return { ...prev, designPattern: { ...prev.designPattern, patterns: n } } as ServiceFormData | Service;
    });
  const handleSave = async () => {
    setHasAttemptedSubmit(true);
    
    // Validate Hero Section
    if (!formData.hero?.title || formData.hero.title.trim() === "") {
      addNotification("Service Title is required", "error");
      setIsLoading(false);
      return;
    }
    
    if (!formData.hero?.description || formData.hero.description.trim() === "") {
      addNotification("Service Description is required", "error");
      setIsLoading(false);
      return;
    }

    // Check if we're creating a new service (not editing)
    const isEditing = Boolean(view === "edit" && (('slug' in formData && formData.slug) || ('_id' in formData && formData._id)));
    
    if (!isEditing && !imageFile && (!formData.hero?.image || formData.hero.image === "")) {
      addNotification("Hero Image is required for new services", "error");
      setIsLoading(false);
      return;
    }

    // Validate Philosophy Section
    if (!formData.philosophy?.title || formData.philosophy.title.trim() === "") {
      addNotification("Philosophy Title is required", "error");
      setIsLoading(false);
      return;
    }
    
    if (!formData.philosophy?.description || formData.philosophy.description.trim() === "") {
      addNotification("Philosophy Description is required", "error");
      setIsLoading(false);
      return;
    }

    // Validate Stats Section
    if (formData.stats?.interiorProjects?.count < 0) {
      addNotification("Interior Projects count cannot be negative", "error");
      setIsLoading(false);
      return;
    }
    
    if (formData.stats?.designAwards?.count < 0) {
      addNotification("Design Awards count cannot be negative", "error");
      setIsLoading(false);
      return;
    }
    
    if (formData.stats?.clientSatisfaction?.percentage < 0 || formData.stats?.clientSatisfaction?.percentage > 100) {
      addNotification("Client Satisfaction percentage must be between 0 and 100", "error");
      setIsLoading(false);
      return;
    }

    // Validate Projects - only validate projects that have at least title or description
    if (formData.projects && formData.projects.length > 0) {
      for (let i = 0; i < formData.projects.length; i++) {
        const project = formData.projects[i];
        const hasTitle = project.title && project.title.trim() !== "";
        const hasDescription = project.description && project.description.trim() !== "";
        
        // If project has either title or description, both are required
        if (hasTitle || hasDescription) {
          if (!hasTitle) {
            addNotification(`Project ${i + 1}: Title is required`, "error");
            setIsLoading(false);
            return;
          }
          if (!hasDescription) {
            addNotification(`Project ${i + 1}: Description is required`, "error");
            setIsLoading(false);
            return;
          }
          
          // Check if project has an image (either new file or existing)
          const hasNewImage = projectImages[i] !== undefined;
          const hasExistingImage = project.image && project.image !== "" && project.image !== "uploaded";
          
          if (!hasNewImage && !hasExistingImage) {
            // Mark image field as touched to show error
            setTouchedFields((prev) => new Set(prev).add(`project-${i}-image`));
            addNotification(`Project ${i + 1}: Image is required`, "error");
            setIsLoading(false);
            return;
          }
        }
        // If project has neither title nor description, it will be filtered out in buildFormData
      }
    }

    // Validate Design Pattern Images (must be exactly 2)
    const existingImagesCount = (formData.designPattern.images || []).filter(
      (img: string) => img && img !== "uploaded"
    ).length;
    const newImagesCount = designPatternImages.length;
    const totalImages = existingImagesCount + newImagesCount;
    
    if (totalImages < 2) {
      addNotification("Design Pattern section requires exactly 2 images (minimum 2)", "error");
      setIsLoading(false);
      return;
    }
    
    if (totalImages > 2) {
      addNotification("Design Pattern section allows maximum 2 images", "error");
      setIsLoading(false);
      return;
    }

    // Validate Design Pattern Client Count
    if (formData.designPattern?.clientCount < 0) {
      addNotification("Client Count cannot be negative", "error");
      setIsLoading(false);
      return;
    }

    // Validate Design Pattern Patterns
    if (formData.designPattern?.patterns && formData.designPattern.patterns.length > 0) {
      for (let i = 0; i < formData.designPattern.patterns.length; i++) {
        const pattern = formData.designPattern.patterns[i];
        if (!pattern.title || pattern.title.trim() === "") {
          addNotification(`Pattern ${i + 1}: Title is required`, "error");
          setIsLoading(false);
          return;
        }
        if (!pattern.description || pattern.description.trim() === "") {
          addNotification(`Pattern ${i + 1}: Description is required`, "error");
          setIsLoading(false);
          return;
        }
        if (!pattern.duration || pattern.duration.trim() === "") {
          addNotification(`Pattern ${i + 1}: Duration is required`, "error");
          setIsLoading(false);
          return;
        }
      }
    }

    setIsLoading(true);

    try {
      // Check if we're updating an existing service or creating a new one
      const isEditing = Boolean(view === "edit" && (('slug' in formData && formData.slug) || ('_id' in formData && formData._id)));
      
      // Log current state before building FormData
      console.log("📋 Current state before build:", {
        isEditing,
        hasImageFile: !!imageFile,
        heroImageInFormData: formData.hero?.image,
        projectsCount: formData.projects?.length,
        projectImagesCount: projectImages.length,
      });
      
      // Build form data using utility function
      const data = buildServiceFormData({
        formData,
        imageFile,
        projectImages,
        designPatternImages,
        isEditing,
      });

      console.log(`🚀 Sending ${isEditing ? 'UPDATE' : 'CREATE'} request to /services...`);
      const serviceId = isEditing && 'slug' in formData ? formData.slug : ('_id' in formData ? formData._id : undefined);
      console.log('Service identifier:', serviceId);
      
      let response;
      if (isEditing) {
        // Update existing service using PATCH
        const service = formData as Service;
        const serviceId = service.slug || service._id;
        if (!serviceId) {
          throw new Error('Service ID is required for update');
        }
        console.log(`Updating service: ${serviceId}`);
        response = await updateData(`/services/${serviceId}`, data) as { success?: boolean; message?: string; data?: unknown };
      } else {
        // Create new service using POST
        console.log(' Creating new service');
        response = await postData("/services", data) as { success?: boolean; message?: string; data?: unknown };
      }
      
      console.log("✅ Response received:", response);
      
      // Log the response data if available
      if (response && typeof response === 'object' && 'data' in response) {
        console.log("📦 Service data in response:", response.data);
        if (response.data && typeof response.data === 'object' && 'hero' in response.data) {
          console.log("🎨 Hero image in response:", (response.data as Service).hero?.image);
        }
      }

      if (response && typeof response === 'object' && 'success' in response && response.success) {
        addNotification(` Service ${isEditing ? 'updated' : 'saved'} successfully!`, "success");
      } else {
        const errorMsg = (response && typeof response === 'object' && 'message' in response) ? String(response.message) : 'Failed to save service';
        addNotification(` ${errorMsg}`, "error");
      }
      
      // Reset form and navigate back
      setFormData(INITIAL_FORM_STATE);
      setView("list");
      setImageFile(null);
      setProjectImages([]);
      setDesignPatternImages([]);
      setTouchedFields(new Set());
      setHasAttemptedSubmit(false);
      
      // Refresh the services list
      await fetchServices();
    } catch (err: unknown) {
      console.error("ERROR DETAILS:");
      console.error("Error object:", err);
      
      const apiError = err as { 
        message?: string; 
        response?: { 
          data?: { 
            message?: string;
            error?: string;
            errors?: Array<{ field?: string; message?: string }> | Record<string, string>;
          }; 
          status?: number; 
          statusText?: string;
        }; 
        request?: unknown; 
        code?: string;
      };
      
      console.error("Error message:", apiError?.message);
      console.error("Error response:", apiError?.response);
      console.error("Error response data:", apiError?.response?.data);
      console.error("Error request:", apiError?.request);
      console.error("Error code:", apiError?.code);
      
      // Better error message handling - show actual backend error
      let errorMessage = "Failed to save service";
      
      // Check for detailed error messages from backend
      if (apiError?.response?.data) {
        const errorData = apiError.response.data;
        
        // Try to get error message from various possible locations
        if (errorData.message) {
          errorMessage = errorData.message;
        } else if (errorData.error) {
          errorMessage = errorData.error;
        } else if (Array.isArray(errorData.errors) && errorData.errors.length > 0) {
          // Handle validation errors array
          const firstError = errorData.errors[0];
          errorMessage = firstError.message || firstError.field 
            ? `${firstError.field || 'Field'}: ${firstError.message || 'Invalid value'}`
            : "Validation error";
        } else if (typeof errorData.errors === 'object' && errorData.errors !== null) {
          // Handle validation errors object
          const errorEntries = Object.entries(errorData.errors);
          if (errorEntries.length > 0) {
            const [field, message] = errorEntries[0];
            errorMessage = `${field}: ${typeof message === 'string' ? message : 'Invalid value'}`;
          }
        }
      } else if (apiError?.message && !apiError.message.includes("Server is not available")) {
        errorMessage = apiError.message;
      } else if (apiError?.response?.status) {
        errorMessage = `Server error (${apiError.response.status}): ${apiError.response.statusText || 'Bad Request - Check console for details'}`;
      }
      
      // Show the error message
      addNotification(`${errorMessage}`, "error");
      
      // Also log the full error data for debugging
      if (apiError?.response?.data) {
        console.error("Full error data:", JSON.stringify(apiError.response.data, null, 2));
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-10 bg-gray-50 min-h-screen relative">
      <NotificationContainer notifications={notifications} onClose={removeNotification} />

      <div className="max-w-7xl mx-auto">
        <PageHeader 
          icon={FolderKanban}
          title="Services Dashboard"
          buttonLabel={view === "list" ? "Add New Service" : undefined}
          onButtonClick={view === "list" ? () => {
            // Initialize with one empty project for easier form filling
            const initialData = {
              ...INITIAL_FORM_STATE,
              projects: [{ title: "", description: "", image: "" }],
            };
            setFormData(initialData);
            setImageFile(null);
            setProjectImages([]);
            setDesignPatternImages([]);
            setView("add");
          } : undefined}
        />
        
        {view !== "list" && (
          <button
            onClick={() => {
              setView("list");
              setFormData(INITIAL_FORM_STATE);
              setImageFile(null);
              setProjectImages([]);
              setDesignPatternImages([]);
            }}
            className="mb-4 p-2 hover:bg-gray-200 rounded-lg transition"
          >
            <ArrowLeft />
          </button>
        )}

        {view === "list" ? (
          isFetchingServices ? (
            <LoadingState message="Loading services..." />
          ) : services.length === 0 ? (
            <EmptyState 
              icon={FolderKanban}
              title="No services found"
              description="Start by adding a new one."
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services?.map((s) => {
                console.log("🎴 Service Card Data:", s.hero?.title, "Image:", s.hero?.image);
                return (
                <ServiceCard
                  key={s._id}
                  service={s}
                  onEdit={(service: Service) => {
                    console.log("✏️ Editing service:", service.hero?.title, "Image:", service.hero?.image);
                    console.log("✏️ Full service object:", service);
                    console.log("✏️ Service feature value:", service.feature);
                    
                    // Create a deep copy to ensure image URLs are preserved
                    const serviceData = {
                      ...service,
                      feature: service.feature || false,
                      hero: {
                        ...service.hero,
                        image: service.hero?.image || ""
                      },
                      projects: service.projects?.map(p => ({
                        ...p,
                        image: p.image || ""
                      })) || [],
                      designPattern: {
                        ...service.designPattern,
                        images: [...(service.designPattern?.images || [])]
                      }
                    };
                    
                    console.log("✏️ Setting formData with preserved images and feature:", serviceData);
                    setFormData(serviceData);
                    setImageFile(null);
                    setProjectImages([]);
                    setDesignPatternImages([]);
                    setView("edit");
                  }}
                  onDelete={() => handleDeleteService(s)}
                />
                );
              })}
            </div>
          )
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSave();
            }}
            noValidate
          >
            <ServiceForm
              formData={formData}
              onHeroChange={handleHeroChange}
              onNestedChange={handleNestedChange}
              imageFile={imageFile}
              onImageChange={(e: React.ChangeEvent<HTMLInputElement>) => setImageFile(e.target.files?.[0] || null)}
              onProjectChange={onProjectChange}
              onProjectImageChange={onProjectImageChange}
              addProject={addProject}
              removeProject={removeProject}
              onPhilosophyChange={handlePhilosophyChange}
              onDesignPatternChange={handleDesignPatternChange}
              onDesignPatternImageChange={handleDesignPatternImageChange}
              addPattern={addPattern}
              removePattern={removePattern}
              onPatternFieldChange={onPatternFieldChange}
              toggleServiceSlug={toggleServiceSlug}
              onFeaturedChange={handleFeaturedChange}
              projectImages={projectImages}
              designPatternImages={designPatternImages}
              onDesignPatternImageRemove={handleDesignPatternImageRemove}
              onDesignPatternExistingImageRemove={handleDesignPatternExistingImageRemove}
              touchedFields={touchedFields}
              setTouchedFields={setTouchedFields}
              hasAttemptedSubmit={hasAttemptedSubmit}
            />
          </form>
        )}
      </div>

      {view !== "list" && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] z-50 animate-in slide-in-from-bottom-5 duration-300">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="text-sm text-gray-500 font-medium hidden md:block">
              You are currently{" "}
              <span className="text-green-600 font-bold uppercase">
                {view}ing
              </span>
              : {formData.hero?.title || "Untitled Service"}
            </div>
            <div className="flex space-x-4 w-full md:w-auto">
              <button
                type="button"
                onClick={() => {
                  setView("list");
                  setFormData(INITIAL_FORM_STATE);
                  setImageFile(null);
                  setProjectImages([]);
                  setDesignPatternImages([]);
                }}
                className="flex-1 md:flex-none px-6 py-2.5 bg-gray-100 text-gray-700 font-bold rounded-lg hover:bg-gray-200 transition flex items-center justify-center"
              >
                <X className="w-5 h-5 mr-2" /> Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={isLoading}
                className={`flex-1 md:flex-none px-10 py-2.5 text-white font-bold rounded-lg shadow-xl transition flex items-center justify-center ${
                  isLoading
                    ? "opacity-70 cursor-not-allowed"
                    : "hover:opacity-90 active:scale-95"
                }`}
                style={THEME_STYLE}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />{" "}
                    Processing...
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5 mr-2" /> Save Service
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <DeleteConfirmationModal
        show={deleteConfirmation.show}
        title={`Delete "${deleteConfirmation.service?.hero?.title || "Service"}"?`}
        message="This will permanently delete this service and all its data. This action cannot be undone."
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
}