'use client';
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { Building2 } from 'lucide-react';
import { getPartnerById, createPartner, updatePartner } from '@/services/partnerService';
import { deleteData } from '@/services/userService';
import { 
    NotificationContainer, 
    DeleteConfirmationModal, 
    LoadingState, 
    EmptyState, 
    PageHeader,
} from '@/components/ui';
import { PartnerCard } from '@/components/partner/PartnerCard';
import { PartnerForm } from '@/components/partner/PartnerForm';
import { PartnerItem, DeleteConfirmation } from '@/components/partner/types';
import { usePartners } from '@/components/partner/hooks/usePartners';
import { buildPartnerFormData } from '@/components/partner/utils/buildFormData';
import { Notification } from '@/components/ui/NotificationToast';

// --- Main Container ---
const PartnerCRUD: React.FC = () => {
    const { partners, isFetchingPartners, fetchPartners } = usePartners();
    const [isAdding, setIsAdding] = useState(false);
    const [editingItem, setEditingItem] = useState<PartnerItem | null>(null);
    const [formData, setFormData] = useState<PartnerItem | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [deleteConfirmation, setDeleteConfirmation] = useState<DeleteConfirmation>({ show: false, partner: null });

    // Fetch partners on component mount
    useEffect(() => {
        fetchPartners().catch(() => addNotification('Failed to load partners', 'error'));
    }, [fetchPartners]);

    const addNotification = (message: string, type: 'success' | 'error') => {
        setNotifications(prev => [...prev, { id: Date.now(), message, type }]);
    };

    const removeNotification = useCallback((id: number) => setNotifications(prev => prev.filter(n => n.id !== id)), []);

    const startAdd = () => {
        setFormData({ 
            id: `${Date.now()}`, 
            title: '', 
            image: ''
        });
        setEditingItem(null);
        setIsAdding(true);
    };

    const extractPayload = (response: unknown): unknown => {
        const resp = response as { data?: unknown; partner?: unknown };
        if (resp.data !== undefined) return resp.data;
        if (resp.partner !== undefined) return resp.partner;
        return response;
    };

    const buildImageUrl = (imagePath: string): string => {
        if (!imagePath) return '';
        // If already a full URL, return as is
        if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
            return imagePath;
        }
        // Use the API base URL (with /api suffix)
        const baseUrl = process.env.NEXT_PUBLIC_IMG_API_URL || 'http://localhost:5000/api';
        const cleanPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
        return `${baseUrl}${cleanPath}`;
    };

    const extractId = (p: Record<string, unknown>, fallback: string): string => {
        if (typeof p.id === 'string') return p.id;
        if (typeof p._id === 'string') return p._id;
        return fallback;
    };

    const startEdit = useCallback(async (item: PartnerItem) => {
        if (!item._apiId) {
            addNotification('Cannot edit partner: Invalid ID', 'error');
            return;
        }

        setIsLoading(true);
        try {
            const response = await getPartnerById(item._apiId);
            
            if (!response) {
                throw new Error('No response received from API');
            }
            
            const responseSuccess = (response as { success?: boolean }).success;
            if (responseSuccess === false) {
                const errorMessage = (response as { message?: string })?.message || 'Failed to fetch partner data';
                throw new Error(errorMessage);
            }
            
            const rawPayload = extractPayload(response);
            
            if (!rawPayload || (typeof rawPayload === 'object' && Object.keys(rawPayload).length === 0)) {
                // Use the item which already has normalized image URL
                const fallbackData: PartnerItem = {
                    ...item,
                    image: item.image || '' // Ensure image is set
                };
                setFormData(fallbackData);
                setEditingItem(fallbackData);
                setIsAdding(false);
                setIsLoading(false);
                return;
            }

            const p = rawPayload as Record<string, unknown>;
            const partnerId = extractId(p, item.id);
            const partnerApiId = extractId(p, item._apiId || '');
            const partnerTitle = typeof p.title === 'string' ? p.title : item.title;
            const image = typeof p.image === 'string' ? p.image : '';
            
            // Build image URL - prefer existing normalized image from item, otherwise normalize the API response
            let imageUrl = item.image || ''; // Default to existing normalized image
            if (image) {
                // If API returns image, normalize it (but item.image is already normalized, so prefer it if it exists)
                const normalizedApiImage = buildImageUrl(image);
                // Use API image if item doesn't have one, or if they're different (API might have updated it)
                if (!item.image || normalizedApiImage !== item.image) {
                    imageUrl = normalizedApiImage;
                } else {
                    imageUrl = item.image; // Use existing normalized image
                }
            }

            const editFormData: PartnerItem = {
                id: partnerId,
                _apiId: partnerApiId,
                title: partnerTitle,
                image: imageUrl
            };

            setFormData(editFormData);
            setEditingItem(editFormData);
            setIsAdding(false);
        } catch (error) {
            console.error('Error fetching partner for edit:', error);
            const errorMessage = error instanceof Error ? error.message : String(error);
            const statusCode = (error as { response?: { status?: number } })?.response?.status;
            
            setFormData({ ...item });
            setEditingItem(item);
            setIsAdding(false);
            
            if (statusCode === 404) {
                addNotification('Partner not found. Using cached data.', 'error');
            } else if (statusCode === 500) {
                addNotification('Server error. Using cached data.', 'error');
            } else if (errorMessage.includes('Network') || errorMessage.includes('ERR_NETWORK')) {
                addNotification('Network error. Using cached data.', 'error');
            } else {
                addNotification(`Error: ${errorMessage}. Using cached data.`, 'error');
            }
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleSave = useCallback(async (
        data: PartnerItem, 
        imageFile: File | null
    ) => {
        if (!data.title.trim()) {
            return addNotification('Please fill in the title field', 'error');
        }

        if (!editingItem && !imageFile) {
            return addNotification('Image is required for new partners', 'error');
        }

        setIsLoading(true);

        try {
            const payload = buildPartnerFormData(data, imageFile, editingItem);
            
            const response = editingItem?._apiId
                ? await updatePartner(editingItem._apiId, payload)
                : await createPartner(payload);
        
            if (response.success) {
                setFormData(null);
                setEditingItem(null);
                setIsAdding(false);
                addNotification(`Partner ${editingItem ? 'updated' : 'created'} successfully`, 'success');
                await fetchPartners();
            } else {
                addNotification(response.message || 'Failed to save partner', 'error');
            }
        } catch (error) {
            console.error('Error saving partner:', error);
            const apiError = error as { response?: { data?: { message?: string } }; message?: string };
            const errorMessage = apiError.response?.data?.message || apiError.message || 'Failed to save partner';
            addNotification(errorMessage, 'error');
        } finally {
            setIsLoading(false);
        }
    }, [editingItem, fetchPartners]);

    const handleDelete = useCallback((id: string, apiId?: string) => {
        if (!apiId) {
            addNotification('Cannot delete partner: Invalid ID', 'error');
            return;
        }

        const partner = partners.find(p => p.id === id);
        if (!partner) {
            addNotification('Partner not found', 'error');
            return;
        }
        
        setDeleteConfirmation({ show: true, partner });
    }, [partners]);

    const confirmDelete = useCallback(async () => {
        const partner = deleteConfirmation.partner;
        if (!partner?._apiId) {
            setDeleteConfirmation({ show: false, partner: null });
            return;
        }

        setDeleteConfirmation({ show: false, partner: null });
        
        try {
            const response = await deleteData<{ success?: boolean; message?: string }>(`/partner/${partner._apiId}`);
            
            if (response?.success) {
                addNotification(`Successfully deleted "${partner.title}"`, 'success');
                await fetchPartners();
            } else {
                addNotification(response?.message || 'Failed to delete partner', 'error');
            }
        } catch (error) {
            console.error('Error deleting partner:', error);
            const apiError = error as { response?: { data?: { message?: string } }; message?: string };
            const errorMessage = apiError.response?.data?.message || apiError.message || 'Failed to delete partner';
            addNotification(errorMessage, 'error');
        }
    }, [deleteConfirmation.partner, fetchPartners]);

    const cancelDelete = useCallback(() => {
        setDeleteConfirmation({ show: false, partner: null });
    }, []);

    const isEditing = isAdding || editingItem;
    const formView = useMemo(() => formData && 
        <PartnerForm 
            formData={formData} 
            isAdding={isAdding} 
            onFormChange={(e) => {
                const { name, value } = e.target;
                setFormData(prev => ({ ...prev!, [name]: value }));
            }} 
            onSave={handleSave} 
            onCancel={() => { 
                setFormData(null); 
                setEditingItem(null); 
                setIsAdding(false);
            }} 
            isLoading={isLoading} 
        />, 
    [formData, isAdding, isLoading, handleSave]);

    return (
        <div className="p-6 md:p-10 bg-gray-50 min-h-screen font-sans">
            <NotificationContainer notifications={notifications} onClose={removeNotification} />
            
            <PageHeader 
                icon={Building2}
                title="Partners"
                buttonLabel="Add New Partner"
                onButtonClick={startAdd}
                buttonDisabled={!!isEditing}
            />

            <DeleteConfirmationModal
                show={deleteConfirmation.show}
                title={`Delete "${deleteConfirmation.partner?.title || "Partner"}"?`}
                message="This will permanently delete this partner and all its data. This action cannot be undone."
                onConfirm={confirmDelete}
                onCancel={cancelDelete}
            />
            
            <div className="max-w-7xl mx-auto">
                {isEditing ? formView : (
                    <>
                        {/* Partners Grid */}
                        {isFetchingPartners && <LoadingState message="Loading partners..." />}
                        {!isFetchingPartners && partners.length === 0 && (
                            <EmptyState 
                                icon={Building2}
                                title="No partners found"
                                description="Get started by adding your first partner."
                            />
                        )}
                        {!isFetchingPartners && partners.length > 0 && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {partners.map(p => <PartnerCard key={p.id} partner={p} onEdit={startEdit} onDelete={handleDelete} />)}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default PartnerCRUD;
