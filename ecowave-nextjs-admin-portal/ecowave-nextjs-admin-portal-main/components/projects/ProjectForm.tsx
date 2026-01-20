'use client';
import React, { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { BookOpen, Layers, Info, Tag } from 'lucide-react';
import { 
    FormInput, 
    FormTextarea, 
    FormSelect,
    FormActionButtons
} from '@/components/ui';
import { ImagePair, ExistingPairUpdate, ProjectFormProps } from '@/components/projects/types';
import { THEME_COLOR } from '@/lib/constants';
import { TestimonialSection } from './TestimonialSection';
import { HeroImageUpload } from './HeroImageUpload';
import { ImagePairSection } from './ImagePairSection';
import { KeyFeaturesSection, KeyFeature } from './KeyFeaturesSection';

export const ProjectForm: React.FC<ProjectFormProps> = ({ 
    formData, 
    isAdding, 
    onFormChange, 
    onSave, 
    onCancel, 
    isLoading, 
    projectTypes, 
    onAddType 
}) => {
    const [heroImage, setHeroImage] = useState<File | null>(null);
    const [imagePairs, setImagePairs] = useState<ImagePair[]>(isAdding ? [
        { beforeImage: null, afterImage: null },
        { beforeImage: null, afterImage: null }
    ] : []);
    const [existingPairUpdates, setExistingPairUpdates] = useState<ExistingPairUpdate[]>(() =>
        (formData.beforeAfterImages || []).map(pair => ({ 
            id: pair.id, 
            beforeFile: null, 
            afterFile: null, 
            beforePreview: null, 
            afterPreview: null, 
            remove: false 
        }))
    );
    const existingPairUpdatesRef = useRef(existingPairUpdates);
    const [formId, setFormId] = useState(formData.id);
    
    // Update ref when existingPairUpdates changes
    useEffect(() => {
        existingPairUpdatesRef.current = existingPairUpdates;
    }, [existingPairUpdates]);

    const existingImagePairs = useMemo(
        () => formData.beforeAfterImages || [],
        [formData.beforeAfterImages]
    );

    // Reset files when form ID changes
    if (formId !== formData.id) {
        setFormId(formData.id);
        setHeroImage(null);
        setImagePairs(isAdding ? [
            { beforeImage: null, afterImage: null },
            { beforeImage: null, afterImage: null }
        ] : []);
        // Clean up preview URLs before resetting
        existingPairUpdates.forEach(update => {
            if (update.beforePreview) URL.revokeObjectURL(update.beforePreview);
            if (update.afterPreview) URL.revokeObjectURL(update.afterPreview);
        });
        setExistingPairUpdates((formData.beforeAfterImages || []).map(pair => ({ 
            id: pair.id, 
            beforeFile: null, 
            afterFile: null, 
            beforePreview: null, 
            afterPreview: null, 
            remove: false 
        })));
    }

    // Cleanup preview URLs on unmount
    useEffect(() => {
        return () => {
            existingPairUpdatesRef.current.forEach(update => {
                if (update.beforePreview) URL.revokeObjectURL(update.beforePreview);
                if (update.afterPreview) URL.revokeObjectURL(update.afterPreview);
            });
        };
    }, []);

    const handleHeroImageChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setHeroImage(file);
            const reader = new FileReader();
            reader.onload = () => {
                if (reader.result) {
                    const event = {
                        target: { name: 'backgroundImage', value: reader.result as string }
                    } as React.ChangeEvent<HTMLInputElement>;
                    onFormChange(event);
                }
            };
            reader.readAsDataURL(file);
        }
    }, [onFormChange]);

    const addImagePair = useCallback(() => {
        setImagePairs([...imagePairs, { beforeImage: null, afterImage: null }]);
    }, [imagePairs]);

    const removeImagePair = useCallback((index: number) => {
        if (imagePairs.length > 1) {
            setImagePairs(imagePairs.filter((_, i) => i !== index));
        }
    }, [imagePairs]);

    const handleBeforeImageChange = useCallback((index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const newPairs = [...imagePairs];
            newPairs[index].beforeImage = file;
            setImagePairs(newPairs);
        }
    }, [imagePairs]);

    const handleAfterImageChange = useCallback((index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const newPairs = [...imagePairs];
            newPairs[index].afterImage = file;
            setImagePairs(newPairs);
        }
    }, [imagePairs]);

    const handleExistingBeforeChange = useCallback((index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const previewUrl = URL.createObjectURL(file);
        setExistingPairUpdates(prev => {
            const next = [...prev];
            if (next[index]?.beforePreview) {
                URL.revokeObjectURL(next[index].beforePreview!);
            }
            next[index] = { ...next[index], beforeFile: file, beforePreview: previewUrl, remove: false };
            return next;
        });
    }, []);

    const handleExistingAfterChange = useCallback((index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const previewUrl = URL.createObjectURL(file);
        setExistingPairUpdates(prev => {
            const next = [...prev];
            if (next[index]?.afterPreview) {
                URL.revokeObjectURL(next[index].afterPreview!);
            }
            next[index] = { ...next[index], afterFile: file, afterPreview: previewUrl, remove: false };
            return next;
        });
    }, []);

    const toggleRemoveExistingPair = useCallback((index: number) => {
        setExistingPairUpdates(prev => {
            const next = [...prev];
            const currentRemove = next[index]?.remove || false;
            next[index] = { ...next[index], remove: !currentRemove };
            return next;
        });
    }, []);

    const handleSave = useCallback(() => {
        onSave(formData, { hero_image: heroImage, imagePairs, existingPairUpdates });
    }, [formData, heroImage, imagePairs, existingPairUpdates, onSave]);


    console.log("🚀 ProjectForm render with formData:", formData);
    return (
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl border border-gray-200 mb-8 animate-in fade-in zoom-in duration-300">
            <h3 className="text-2xl font-bold mb-6 border-b pb-2" style={{ color: THEME_COLOR }}>
                {isAdding ? 'Add New Project' : 'Edit Project'}
            </h3>
            
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 mb-6">
                <div>
                    <FormInput 
                        icon={BookOpen} 
                        label="Project Title" 
                        name="title" 
                        value={formData.title || ''} 
                        onChange={onFormChange}
                        className="mt-4" 
                    />
                    <div className="flex items-center mb-6 px-1">
                        <input
                            type="checkbox"
                            id="feature"
                            name="feature"
                            checked={formData.feature || false}
                            onChange={(e) => {
                                const event = {
                                    target: {
                                        name: 'feature',
                                        value: e.target.checked,
                                        type: 'checkbox',
                                        checked: e.target.checked
                                    }
                                } as unknown as React.ChangeEvent<HTMLInputElement>;
                                onFormChange(event);
                            }}
                            className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500 cursor-pointer"
                        />
                        <label htmlFor="feature" className="ml-2 text-sm font-medium text-gray-700 cursor-pointer">
                            Featured Project
                        </label>
                    </div>
                    <FormSelect 
                        icon={Tag} 
                        label="Type" 
                        name="type" 
                        value={formData.type || ''} 
                        onChange={onFormChange} 
                        allowCustomInput={true}
                        options={projectTypes}
                        onAddNew={onAddType}
                        className="mt-4"
                    />
                    <FormInput 
                        icon={Layers} 
                        label="Project Type" 
                        name="projectType" 
                        value={formData.projectType || ''} 
                        onChange={onFormChange}
                        className="mt-4" 
                    />
                    <FormInput 
                        icon={Info} 
                        label="Location" 
                        name="location" 
                        value={formData.location || ''} 
                        onChange={onFormChange}
                        className="mt-4" 
                    />
                </div>
                <div>
                    <FormInput 
                        icon={Info} 
                        label="Year" 
                        name="year" 
                        value={formData.year || ''} 
                        onChange={onFormChange}
                        className="mt-4" 
                    />
                    <FormInput 
                        icon={Info} 
                        label="Area" 
                        name="area" 
                        value={formData.area || ''} 
                        onChange={onFormChange}
                        className="mt-4" 
                    />
                    <FormInput 
                        icon={Info} 
                        label="Client" 
                        name="client" 
                        value={formData.client || ''} 
                        onChange={onFormChange}
                        className="mt-4" 
                    />
                    <FormInput 
                        icon={Info} 
                        label="Duration" 
                        name="duration" 
                        value={formData.duration || ''} 
                        onChange={onFormChange}
                        className="mt-4" 
                    />
                </div>
            </div>

            {/* Description Fields */}
            <div className="mb-6">
                <FormTextarea 
                    icon={Info} 
                    label="Description" 
                    name="description" 
                    value={formData.description || ''} 
                    onChange={onFormChange} 
                    rows={3}
                    className="mt-4" 
                />
                <FormTextarea 
                    icon={Info} 
                    label="Project Overview" 
                    name="projectOverview" 
                    value={formData.projectOverview || ''} 
                    onChange={onFormChange} 
                    rows={3}
                    className="mt-4" 
                />
            </div>

            {/* Key Features Section */}
            <KeyFeaturesSection
                features={Array.isArray(formData.keyFeatures) ? formData.keyFeatures : []}
                onFeaturesChange={(features) => {
                    const event = {
                        target: { name: 'keyFeatures', value: features }
                    } as unknown as React.ChangeEvent<HTMLInputElement>;
                    onFormChange(event);
                }}
            />

            {/* Testimonial Section */}
            <TestimonialSection 
                formData={formData}
                onFormChange={onFormChange}
            />

            {/* Hero Image */}
            <HeroImageUpload 
                backgroundImage={formData.backgroundImage}
                heroImage={heroImage}
                onImageChange={handleHeroImageChange}
            />

            {/* Before/After Images */}
            <ImagePairSection
                existingImagePairs={existingImagePairs}
                existingPairUpdates={existingPairUpdates}
                imagePairs={imagePairs}
                onAddPair={addImagePair}
                onRemovePair={removeImagePair}
                onBeforeImageChange={handleBeforeImageChange}
                onAfterImageChange={handleAfterImageChange}
                onExistingBeforeChange={handleExistingBeforeChange}
                onExistingAfterChange={handleExistingAfterChange}
                onToggleRemove={toggleRemoveExistingPair}
            />

            <FormActionButtons 
                onSave={handleSave} 
                onCancel={onCancel} 
                isLoading={isLoading}
                saveLabel={isAdding ? 'Save Project' : 'Update Project'}
            />
        </div>
    );
};

