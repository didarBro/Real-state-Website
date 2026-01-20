'use client';
import React, { useEffect } from 'react';
import { Award, Building2, Calendar, FileText, Trophy, Star } from 'lucide-react';
import { 
    NotificationContainer, 
    FormInput,
    FormTextarea,
    DeleteConfirmationModal, 
    LoadingState, 
    PageHeader,
    FormActionButtons,
    ItemActionButtons 
} from '@/components/ui';
import { useNotifications, useFormState, useCRUD, useDeleteConfirmation } from '@/lib/hooks';
import { THEME_COLOR, THEME_STYLE } from '@/lib/constants';
import { formatErrorMessage } from '@/lib/errorHandlers';

// --- TypeScript Definitions ---
interface Honored {
    id?: string;
    slug?: string;
    org: string;
    title: string;
    year: string;
    desc: string;
}

const initialFormData: Honored = {
    org: '',
    title: '',
    year: '',
    desc: '',
};

// --- Form Component ---
const HonoredForm: React.FC<{
    formData: Honored;
    isAdding: boolean;
    onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onSave: () => void;
    onCancel: () => void;
    isLoading: boolean;
}> = ({ formData, isAdding, onFormChange, onSave, onCancel, isLoading }) => {
    return (
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl border border-gray-200 mb-8">
            <h3 className="text-2xl font-bold mb-6 border-b pb-2" style={{ color: THEME_COLOR }}>
                {isAdding ? 'Add New Honored Entry' : 'Edit Honored Entry'}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput icon={Building2} label="Organization" name="org" value={formData.org} onChange={onFormChange} />
                <FormInput icon={Award} label="Title" name="title" value={formData.title} onChange={onFormChange} />
                <FormInput icon={Calendar} label="Year" name="year" value={formData.year} onChange={onFormChange} />
                <div className="md:col-span-2">
                    <FormTextarea icon={FileText} label="Description" name="desc" value={formData.desc} onChange={onFormChange} rows={4} />
                </div>
            </div>

            <FormActionButtons onSave={onSave} onCancel={onCancel} isLoading={isLoading} />
        </div>
    );
};

// --- Main Component ---
const HonoredCRUD: React.FC = () => {
    const { notifications, addNotification, removeNotification } = useNotifications();
    const { formData, isAdding, editingItem, startAdd, startEdit, handleCancel, handleFormChange, isEditingMode } = useFormState<Honored>({ initialData: initialFormData });
    const { deleteConfirmation, showDeleteConfirmation, hideDeleteConfirmation, confirmDelete } = useDeleteConfirmation<Honored>();

    const { data: honored, isLoading, isFetching, fetchData, createItem, updateItem, deleteItem } = useCRUD<Honored>({
        endpoint: '/company-owner/honor',
        onSuccess: (action) => {
            if (action === 'create') addNotification('Honored entry created successfully!', 'success');
            if (action === 'update') addNotification('Honored entry updated successfully!', 'success');
            if (action === 'delete') addNotification('Honored entry deleted successfully', 'success');
        },
        onError: (error, action) => {
            if (action === 'fetch') addNotification('Failed to load honored entries', 'error');
        }
    });

    useEffect(() => {
        fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleSave = async () => {
        if (!formData || !formData.org.trim() || !formData.title.trim() || !formData.year.trim() || !formData.desc.trim()) {
            return addNotification('Please fill in all required fields', 'error');
        }

        try {
            const payload = {
                org: formData.org.trim(),
                title: formData.title.trim(),
                year: formData.year.trim(),
                desc: formData.desc.trim(),
            };

            if (editingItem && editingItem.slug) {
                await updateItem(editingItem.slug, payload);
            } else {
                await createItem(payload);
            }

            handleCancel();
        } catch (error: unknown) {
            const errorMessage = formatErrorMessage(error, 'Failed to save honored entry');
            addNotification(errorMessage, 'error');
        }
    };

    const handleDeleteConfirm = async (item: Honored) => {
        if (!item.slug) return;
        try {
            await deleteItem(item.slug);
        } catch (error: unknown) {
            const errorMessage = formatErrorMessage(error, 'Failed to delete');
            addNotification(errorMessage, 'error');
        }
    };

    const HonoredItem: React.FC<{ item: Honored }> = ({ item }) => {
        return (
            <div className="group relative p-8 rounded-2xl shadow-lg bg-gradient-to-br from-white via-white to-green-50/30 border border-gray-200 hover:shadow-2xl hover:border-green-200 transition-all duration-300 transform hover:-translate-y-1">
                <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-[#3DB246] to-green-300 rounded-l-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="absolute top-6 right-6 z-10">
                    <ItemActionButtons onEdit={() => startEdit(item)} onDelete={() => showDeleteConfirmation(item)} />
                </div>

                <div className="absolute top-6 left-6 flex items-center justify-center w-14 h-14 bg-gradient-to-br from-[#3DB246] to-green-400 rounded-2xl shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <Trophy className="w-7 h-7 text-white" />
                </div>

                <div className="pl-20 pr-24">
                    <div className="mb-4">
                        <div className="flex items-center gap-2 mb-1">
                            <Building2 className="w-4 h-4 text-gray-400" />
                            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Recognized By</span>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-1 group-hover:text-[#3DB246] transition-colors duration-300">
                            {item.org}
                        </h3>
                    </div>

                    <div className="mb-4 p-4 bg-gradient-to-r from-green-50 to-transparent rounded-lg border-l-4 border-[#3DB246]">
                        <div className="flex items-start gap-3">
                            <Star className="w-5 h-5 text-[#3DB246] mt-0.5 flex-shrink-0" fill="#3DB246" />
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Award Title</p>
                                <h4 className="text-lg font-bold text-gray-800 leading-tight">
                                    {item.title}
                                </h4>
                            </div>
                        </div>
                    </div>

                    <div className="mb-5">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-200 rounded-full shadow-sm">
                            <Calendar className="w-4 h-4 text-[#3DB246]" />
                            <span className="text-sm font-bold text-gray-700">{item.year}</span>
                        </div>
                    </div>

                    <div className="border-t border-gray-200 pt-4">
                        <div className="flex items-start gap-3">
                            <FileText className="w-4 h-4 text-[#3DB246] mt-1 flex-shrink-0" />
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Description</p>
                                <p className="text-gray-700 leading-relaxed text-base">
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#3DB246] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50/20">
            <div className="p-6 md:p-10">
                <NotificationContainer notifications={notifications} onClose={removeNotification} />

                <div className="mb-10">
                    <div className="bg-gradient-to-r from-white to-green-50/50 rounded-2xl shadow-lg border border-gray-200 p-6 md:p-8">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                            <div className="flex items-center gap-4">
                                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#3DB246] to-green-400 rounded-2xl shadow-lg">
                                    <Trophy className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 flex items-center gap-2">
                                        Honored Management
                                    </h1>
                                    <p className="text-sm text-gray-600 mt-1">
                                        Manage awards and recognitions received by the company
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={startAdd}
                                disabled={isEditingMode}
                                className="px-6 py-3 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
                                style={THEME_STYLE}
                            >
                                <Award className="w-5 h-5" /> 
                                <span>Add New Award</span>
                            </button>
                        </div>
                        
                        <div className="mt-6 pt-6 border-t border-gray-200">
                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-2">
                                    <Award className="w-5 h-5 text-[#3DB246]" />
                                    <span className="text-sm font-medium text-gray-600">
                                        Total Awards: <span className="font-bold text-gray-900">{honored.length}</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {isEditingMode && formData && (
                    <HonoredForm
                        formData={formData}
                        isAdding={isAdding}
                        onFormChange={handleFormChange}
                        onSave={handleSave}
                        onCancel={handleCancel}
                        isLoading={isLoading}
                    />
                )}

                {!isEditingMode && (
                    isFetching ? (
                        <div className="flex flex-col items-center justify-center py-20">
                            <div className="relative">
                                <div className="w-20 h-20 border-4 border-green-100 rounded-full"></div>
                                <div className="w-20 h-20 border-4 border-[#3DB246] border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
                            </div>
                            <div className="mt-6 text-center">
                                <p className="text-lg font-semibold text-gray-700">Loading awards...</p>
                                <p className="text-sm text-gray-500 mt-1">Please wait while we fetch the data</p>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {honored.length === 0 ? (
                                <div className="text-center p-16 bg-gradient-to-br from-white to-green-50/30 rounded-2xl shadow-lg border-2 border-dashed border-gray-300">
                                    <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full mx-auto mb-6">
                                        <Trophy className="w-10 h-10 text-gray-400" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-800 mb-2">No Awards Yet</h3>
                                    <p className="text-base text-gray-600 mb-6 max-w-md mx-auto">
                                        Start showcasing your achievements by adding your first award or recognition.
                                    </p>
                                    <button
                                        onClick={startAdd}
                                        className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                                        style={THEME_STYLE}
                                    >
                                        <Award className="w-5 h-5" />
                                        Add Your First Award
                                    </button>
                                </div>
                            ) : (
                                honored.map((item, index) => (
                                    <HonoredItem key={item.slug || item.id || index} item={item} />
                                ))
                            )}
                        </div>
                    )
                )}

                <DeleteConfirmationModal
                    show={deleteConfirmation.show}
                    title="Delete Award?"
                    message={`Are you sure you want to delete "${deleteConfirmation.item?.title}"? This action cannot be undone. The award entry will be permanently removed.`}
                    onConfirm={() => confirmDelete(handleDeleteConfirm)}
                    onCancel={hideDeleteConfirmation}
                />
            </div>
        </div>
    );
};

export default HonoredCRUD;
