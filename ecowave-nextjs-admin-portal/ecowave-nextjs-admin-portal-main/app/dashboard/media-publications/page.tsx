'use client';
import React, { useState, useEffect } from 'react';
import { Newspaper, Building2, Calendar, Link as LinkIcon, ExternalLink } from 'lucide-react';
import { 
    NotificationContainer, 
    FormInput, 
    DeleteConfirmationModal, 
    LoadingState, 
    EmptyState, 
    PageHeader,
    FormActionButtons,
    ItemActionButtons 
} from '@/components/ui';
import { useNotifications, useFormState, useCRUD, useDeleteConfirmation } from '@/lib/hooks';
import { THEME_COLOR, API_BASE_URL } from '@/lib/constants';
import { formatErrorMessage, isValidUrl } from '@/lib/errorHandlers';

// --- TypeScript Definitions ---
interface MediaPublication {
    id?: string;
    org: string;
    title: string;
    date: string;
    link: string;
    img?: string;
}

const initialFormData: MediaPublication = {
    org: '',
    title: '',
    date: '',
    link: '',
    img: '',
};

// --- Form Component ---
const MediaPublicationForm: React.FC<{
    formData: MediaPublication;
    isAdding: boolean;
    onFormChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onSave: () => void;
    onCancel: () => void;
    isLoading: boolean;
    imageFile: File | null;
    imagePreview: string | null;
    onImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onRemoveImage: () => void;
}> = ({ formData, isAdding, onFormChange, onSave, onCancel, isLoading, imageFile, imagePreview, onImageChange, onRemoveImage }) => {
    return (
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl border border-gray-200 mb-8">
            <h3 className="text-2xl font-bold mb-6 border-b pb-2" style={{ color: THEME_COLOR }}>
                {isAdding ? 'Add New Media & Publication' : 'Edit Media & Publication'}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput icon={Building2} label="Organization/Publication" name="org" value={formData.org} onChange={onFormChange} />
                <FormInput icon={Calendar} label="Date (e.g. November 2025)" name="date" value={formData.date} onChange={onFormChange} />
                <div className="md:col-span-2">
                    <FormInput icon={Newspaper} label="Article Title" name="title" value={formData.title} onChange={onFormChange} />
                </div>
                <div className="md:col-span-2">
                    <FormInput icon={LinkIcon} label="Article Link (URL)" name="link" value={formData.link} onChange={onFormChange} type="url" />
                </div>

                {/* Image Upload */}
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Publication Image (Optional)
                    </label>
                    <div className="flex items-center gap-4">
                        <label className="flex items-center justify-center px-4 py-2 bg-white border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                            <input
                                type="file"
                                accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
                                onChange={onImageChange}
                                className="hidden"
                            />
                            <span className="text-sm text-gray-600">Choose Image</span>
                        </label>
                        {imagePreview && (
                            <button
                                type="button"
                                onClick={onRemoveImage}
                                className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition text-sm"
                            >
                                Remove Image
                            </button>
                        )}
                    </div>
                    
                    {imagePreview && (
                        <div className="mt-4">
                            <img
                                src={imagePreview}
                                alt="Preview"
                                className="max-w-xs h-auto rounded-lg border-2 border-gray-200 shadow-md"
                            />
                        </div>
                    )}
                </div>
            </div>

            <FormActionButtons onSave={onSave} onCancel={onCancel} isLoading={isLoading} />
        </div>
    );
};

// --- Main Component ---
const MediaPublicationsCRUD: React.FC = () => {
    const { notifications, addNotification, removeNotification } = useNotifications();
    const { formData, setFormData, isAdding, editingItem, startAdd, startEdit, handleCancel, handleFormChange, isEditingMode } = useFormState<MediaPublication>({ initialData: initialFormData });
    const { deleteConfirmation, showDeleteConfirmation, hideDeleteConfirmation, confirmDelete } = useDeleteConfirmation<MediaPublication>();
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const { data: publications, isLoading, isFetching, fetchData, createItem, updateItem, deleteItem } = useCRUD<MediaPublication>({
        endpoint: '/media-publications',
        onSuccess: (action) => {
            if (action === 'create') addNotification('Media & Publication created successfully!', 'success');
            if (action === 'update') addNotification('Media & Publication updated successfully!', 'success');
            if (action === 'delete') addNotification('Media & Publication deleted successfully', 'success');
        },
        onError: (error, action) => {
            if (action === 'fetch') addNotification('Failed to load media & publications', 'error');
        }
    });

    useEffect(() => {
        fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleStartEdit = (item: MediaPublication) => {
        startEdit(item);
        setImageFile(null);
        setImagePreview(item.img ? `${API_BASE_URL}${item.img}` : null);
    };

    const handleCancelForm = () => {
        handleCancel();
        setImageFile(null);
        setImagePreview(null);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
            if (!validTypes.includes(file.type)) {
                addNotification('Please select a valid image file (JPG, PNG, WEBP, GIF)', 'error');
                return;
            }

            if (file.size > 5 * 1024 * 1024) {
                addNotification('Image size must be less than 5MB', 'error');
                return;
            }

            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => setImagePreview(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveImage = () => {
        setImageFile(null);
        setImagePreview(null);
        if (formData) setFormData({ ...formData, img: '' });
    };

    const handleSave = async () => {
        if (!formData || !formData.org.trim() || !formData.title.trim() || !formData.date.trim() || !formData.link.trim()) {
            return addNotification('Please fill in all required fields', 'error');
        }

        if (!isValidUrl(formData.link)) {
            return addNotification('Please enter a valid URL for the link', 'error');
        }

        try {
            const payload = new FormData();
            payload.append('org', formData.org.trim());
            payload.append('title', formData.title.trim());
            payload.append('date', formData.date.trim());
            payload.append('link', formData.link.trim());
            
            if (imageFile) {
                payload.append('img', imageFile);
            } else if (!imagePreview && editingItem?.img) {
                payload.append('removeImg', 'true');
            }

            if (editingItem && editingItem.id) {
                await updateItem(editingItem.id, payload);
            } else {
                await createItem(payload);
            }

            handleCancelForm();
        } catch (error: unknown) {
            const errorMessage = formatErrorMessage(error, 'Failed to save media & publication');
            addNotification(errorMessage, 'error');
        }
    };

    const handleDeleteConfirm = async (item: MediaPublication) => {
        if (!item.id) return;
        try {
            await deleteItem(item.id);
        } catch (error: unknown) {
            const errorMessage = formatErrorMessage(error, 'Failed to delete');
            addNotification(errorMessage, 'error');
        }
    };

    const MediaPublicationItem: React.FC<{ item: MediaPublication }> = ({ item }) => {
        return (
            <div className="group relative rounded-xl shadow-lg bg-white border border-gray-100 hover:shadow-2xl hover:border-[#3DB246] transition-all duration-300 overflow-hidden flex flex-col h-full">
                {item.img ? (
                    <div className="relative h-48 bg-gray-200 overflow-hidden">
                        <img
                            src={ process.env.NEXT_PUBLIC_IMG_API_URL + item.img}
                            // src={API_BASE_URL + item.img}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-3 right-3">
                            <ItemActionButtons onEdit={() => handleStartEdit(item)} onDelete={() => showDeleteConfirmation(item)} />
                        </div>
                    </div>
                ) : (
                    <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                        <Newspaper className="w-16 h-16 text-gray-300" />
                        <div className="absolute top-3 right-3">
                            <ItemActionButtons onEdit={() => handleStartEdit(item)} onDelete={() => showDeleteConfirmation(item)} />
                        </div>
                    </div>
                )}

                <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <Building2 className="w-4 h-4 shrink-0" style={{ color: THEME_COLOR }} />
                        <h3 className="text-sm font-semibold text-gray-600 truncate">{item.org}</h3>
                    </div>

                    <h4 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 min-h-[3.5rem] group-hover:text-[#3db246] transition-colors">
                        {item.title}
                    </h4>

                    <div className="flex items-center gap-2 mb-4">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{item.date}</span>
                    </div>

                    <div className="mt-auto pt-4 border-t border-gray-100">
                        <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-[#3DB246] hover:text-[#2d8a3a] font-medium transition group/link"
                        >
                            <LinkIcon className="w-4 h-4 shrink-0" />
                            <span className="text-sm truncate flex-1">View Article</span>
                            <ExternalLink className="w-4 h-4 shrink-0 group-hover/link:translate-x-1 transition-transform" />
                        </a>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="p-6 md:p-10 bg-gray-50 min-h-screen">
            <NotificationContainer notifications={notifications} onClose={removeNotification} />

            <PageHeader 
                icon={Newspaper} 
                title="Media & Publications Management" 
                buttonLabel="Add New Entry" 
                onButtonClick={startAdd}
                buttonDisabled={isEditingMode}
            />

            {isEditingMode && formData && (
                <MediaPublicationForm
                    formData={formData}
                    isAdding={isAdding}
                    onFormChange={handleFormChange}
                    onSave={handleSave}
                    onCancel={handleCancelForm}
                    isLoading={isLoading}
                    imageFile={imageFile}
                    imagePreview={imagePreview}
                    onImageChange={handleImageChange}
                    onRemoveImage={handleRemoveImage}
                />
            )}

            {!isEditingMode && (
                isFetching ? (
                    <LoadingState message="Loading media & publications..." />
                ) : (
                    <>
                        {publications.length === 0 ? (
                            <EmptyState 
                                icon={Newspaper}
                                title="No media & publications added yet."
                                description='Click "Add New Entry" to begin.'
                            />
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {publications.map((item, index) => (
                                    <MediaPublicationItem key={item.id || index} item={item} />
                                ))}
                            </div>
                        )}
                    </>
                )
            )}

            <DeleteConfirmationModal
                show={deleteConfirmation.show}
                title={`Delete "${deleteConfirmation.item?.title}"?`}
                message="This will permanently delete this media & publication entry. This action cannot be undone."
                onConfirm={() => confirmDelete(handleDeleteConfirm)}
                onCancel={hideDeleteConfirmation}
            />
        </div>
    );
};

export default MediaPublicationsCRUD;
