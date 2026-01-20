'use client';
import React, { useState, useCallback, useEffect } from 'react';
import { Building2, Image as ImageIcon } from 'lucide-react';
import { 
    FormInput, 
    FormActionButtons
} from '@/components/ui';
import { ImageUpload } from '@/components/ui/ImageUpload';
import { PartnerFormProps } from './types';
import { THEME_COLOR } from '@/lib/constants';

export const PartnerForm: React.FC<PartnerFormProps> = ({ 
    formData, 
    isAdding, 
    onFormChange, 
    onSave, 
    onCancel, 
    isLoading
}) => {
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(formData.image || null);

    // Reset image state when formData changes (e.g., switching between add/edit)
    useEffect(() => {
        if (isAdding) {
            // Reset for new partner
            setImageFile(null);
            setImagePreview(null);
        } else {
            // Set preview for editing
            setImagePreview(formData.image || null);
        }
    }, [isAdding, formData.id]); // Reset when switching partners

    // Update preview when formData.image changes (e.g., when editing)
    useEffect(() => {
        if (formData.image && !imageFile) {
            // Ensure the image URL is properly set
            setImagePreview(formData.image);
        } else if (!formData.image && !imageFile) {
            setImagePreview(null);
        }
    }, [formData.image, imageFile]);

    const handleImageChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onload = () => {
                if (reader.result) {
                    setImagePreview(reader.result as string);
                }
            };
            reader.readAsDataURL(file);
        }
    }, []);

    const handleRemoveImage = useCallback(() => {
        setImageFile(null);
        setImagePreview(null);
    }, []);

    const handleSave = useCallback(() => {
        if (!formData.title.trim()) {
            return;
        }
        onSave(formData, imageFile);
    }, [formData, imageFile, onSave]);

    return (
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl border border-gray-200 mb-8 animate-in fade-in zoom-in duration-300">
            <h3 className="text-2xl font-bold mb-6 border-b pb-2" style={{ color: THEME_COLOR }}>
                {isAdding ? 'Add New Partner' : 'Edit Partner'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                <div>
                    <FormInput 
                        icon={Building2} 
                        label="Partner Title" 
                        name="title" 
                        value={formData.title || ''} 
                        onChange={onFormChange} 
                    />
                </div>
                
                <div>
                    <ImageUpload
                        label="Partner Image"
                        name="image"
                        value={imageFile}
                        onChange={handleImageChange}
                        onRemove={handleRemoveImage}
                        preview={imagePreview}
                        accept="image/*"
                        showPreview={true}
                    />
                </div>
            </div>

            <FormActionButtons 
                onSave={handleSave} 
                onCancel={onCancel} 
                isLoading={isLoading}
                saveLabel={isAdding ? 'Save Partner' : 'Update Partner'}
            />
        </div>
    );
};

