'use client';
import React, { useState, useCallback, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X, BarChart3, ImageIcon, Loader2, Upload, CheckCircle, AlertTriangle, TrendingUp } from 'lucide-react';
import { getData, postData, updateData, deleteData } from '@/services/userService';

// --- Configuration ---
const THEME_COLOR = '#3DB246'; 
const THEME_STYLE: React.CSSProperties = { backgroundColor: THEME_COLOR };

// --- TypeScript Definitions ---
interface Achievement {
    id?: string;
    title: string;
    projectNumbers: string;
    image: string;
}

interface Notification {
    id: number;
    message: string;
    type: 'success' | 'error';
}

// --- Notification Toast ---
const NotificationToast: React.FC<{ notification: Notification; onClose: (id: number) => void }> = ({ notification, onClose }) => {
    const Icon = notification.type === 'success' ? CheckCircle : AlertTriangle;
    const bgColor = notification.type === 'success' ? 'bg-green-500' : 'bg-red-500';

    useEffect(() => {
        const timer = setTimeout(() => onClose(notification.id), 4000);
        return () => clearTimeout(timer);
    }, [notification.id, onClose]);

    return (
        <div className={`flex items-center p-4 mb-4 text-white rounded-lg shadow-lg ${bgColor} animate-in slide-in-from-top-2 duration-300`} role="alert">
            <Icon className="w-5 h-5 mr-3" />
            <div className="text-sm font-medium">{notification.message}</div>
            <button onClick={() => onClose(notification.id)} className="ml-auto p-1.5 hover:bg-white hover:bg-opacity-20 rounded-lg transition">
                <X className="w-5 h-5" />
            </button>
        </div>
    );
};

// --- Form Component ---
const AchievementForm: React.FC<{
    formData: Achievement;
    isAdding: boolean;
    imageFile: File | null;
    onFormChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onSave: () => void;
    onCancel: () => void;
    isLoading: boolean;
}> = ({ formData, isAdding, imageFile, onFormChange, onImageChange, onSave, onCancel, isLoading }) => {
    return (
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl border border-gray-200 mb-8">
            <h3 className="text-2xl font-bold mb-6 border-b pb-2" style={{ color: THEME_COLOR }}>
                {isAdding ? 'Add New Achievement' : 'Edit Achievement'}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8">
                {/* Fields */}
                <div className="md:col-span-1 space-y-6">
                    <div className="relative w-full group">
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={onFormChange}
                            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-green-500 peer"
                            placeholder=" "
                        />
                        <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-focus:text-green-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                            <TrendingUp className="w-4 h-4 inline mr-1" />
                            Title (e.g., "Completed Projects")
                        </label>
                    </div>

                    <div className="relative w-full group">
                        <input
                            type="text"
                            name="projectNumbers"
                            value={formData.projectNumbers}
                            onChange={onFormChange}
                            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-green-500 peer"
                            placeholder=" "
                        />
                        <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-focus:text-green-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                            <BarChart3 className="w-4 h-4 inline mr-1" />
                            Number (e.g., "150+")
                        </label>
                    </div>
                </div>

                {/* Image Upload */}
                <div className="md:col-span-2 flex flex-col items-center justify-center bg-gray-50 rounded-xl p-6 border-2 border-dashed border-gray-200">
                    <h4 className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wider">Icon/Image</h4>
                    <div className="w-32 h-32 bg-white rounded-lg overflow-hidden border-2 border-gray-200 mb-4">
                        {imageFile || formData.image ? (
                            <img
                                src={
                                    imageFile
                                        ? URL.createObjectURL(imageFile)
                                        : formData.image?.startsWith('http')
                                            ? formData.image
                                            : `${process.env.NEXT_PUBLIC_IMG_API_URL || 'http://localhost:5000'}${formData.image}`
                                }
                                alt="Preview"
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.currentTarget.src = 'https://via.placeholder.com/300/CCCCCC/FFFFFF?text=No+Image';
                                }}
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center">
                                <ImageIcon className="w-10 h-10 text-gray-300" />
                            </div>
                        )}
                    </div>
                    <label className="cursor-pointer text-white font-semibold py-2 px-4 rounded-lg shadow transition flex items-center text-sm" style={THEME_STYLE}>
                        <Upload className="w-4 h-4 mr-2" />
                        {imageFile ? imageFile.name : 'Upload Image'}
                        <input type="file" className="hidden" accept="image/*" onChange={onImageChange} />
                    </label>
                    {imageFile && <p className="mt-2 text-xs text-green-600">New: {imageFile.name}</p>}
                </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end space-x-4 mt-8 pt-4 border-t">
                <button onClick={onCancel} className="px-6 py-2 bg-gray-300 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-400 transition">
                    <X className="w-5 h-5 inline mr-1" /> Cancel
                </button>
                <button
                    onClick={onSave}
                    disabled={isLoading}
                    className={`px-6 py-2 text-white font-semibold rounded-lg shadow-md transition flex items-center ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:opacity-90'}`}
                    style={THEME_STYLE}
                >
                    {isLoading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Save className="w-5 h-5 inline mr-2" />}
                    {isLoading ? 'Saving...' : 'Save Achievement'}
                </button>
            </div>
        </div>
    );
};

// --- Main Component ---
const AchievementsCRUD: React.FC = () => {
    const [achievements, setAchievements] = useState<Achievement[]>([]);
    const [isAdding, setIsAdding] = useState(false);
    const [editingItem, setEditingItem] = useState<Achievement | null>(null);
    const [formData, setFormData] = useState<Achievement | null>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [deleteConfirmation, setDeleteConfirmation] = useState<{
        show: boolean;
        item: Achievement | null;
    }>({ show: false, item: null });

    const addNotification = (message: string, type: 'success' | 'error') => {
        setNotifications(prev => [...prev, { id: Date.now(), message, type }]);
    };

    const removeNotification = useCallback((id: number) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    }, []);

    // Fetch achievements on mount
    useEffect(() => {
        fetchAchievements();
    }, []);

    const fetchAchievements = async () => {
        setIsFetching(true);
        try {
            console.log('📥 Fetching achievements...');
            const response: any = await getData('/statistic/project');
            console.log('📦 Achievements response:', response);
            
            if (response && response.data) {
                setAchievements(response.data);
            } else if (Array.isArray(response)) {
                setAchievements(response);
            }
        } catch (error) {
            console.error('Error fetching achievements:', error);
            addNotification('Failed to load achievements', 'error');
        } finally {
            setIsFetching(false);
        }
    };

    const createNewFormData = (): Achievement => ({
        title: '',
        projectNumbers: '',
        image: '',
    });

    const startAdd = () => {
        setFormData(createNewFormData());
        setImageFile(null);
        setEditingItem(null);
        setIsAdding(true);
    };

    const startEdit = (item: Achievement) => {
        setFormData({ ...item });
        setImageFile(null);
        setEditingItem(item);
        setIsAdding(false);
    };

    const handleCancel = () => {
        setFormData(null);
        setImageFile(null);
        setEditingItem(null);
        setIsAdding(false);
    };

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => prev ? { ...prev, [name]: value } : createNewFormData());
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
        }
    };

    const handleSave = async () => {
        if (!formData || !formData.title.trim() || !formData.projectNumbers.trim()) {
            return addNotification('Please fill in all required fields', 'error');
        }

        if (!editingItem && !imageFile) {
            return addNotification('Please upload an image', 'error');
        }

        setIsLoading(true);
        try {
            const payload = new FormData();
            payload.append('title', formData.title);
            payload.append('projectNumbers', formData.projectNumbers);

            if (imageFile) {
                payload.append('image', imageFile);
            } else if (editingItem && editingItem.image) {
                payload.append('imageUrl', editingItem.image);
            }

            console.group(`🚀 ${editingItem ? 'UPDATE' : 'CREATE'} Achievement`);
            for (let [key, value] of payload.entries()) {
                console.log(`${key}:`, value instanceof File ? `FILE: ${value.name}` : value);
            }
            console.groupEnd();

            if (editingItem && editingItem.id) {
                await updateData(`/statistic/project/${editingItem.id}`, payload);
                addNotification('Achievement updated successfully!', 'success');
            } else {
                await postData('/statistic/project', payload);
                addNotification('Achievement created successfully!', 'success');
            }

            await fetchAchievements();
            handleCancel();
        } catch (error: any) {
            console.error('Error saving achievement:', error);
            
            let errorMessage = 'Failed to save achievement';
            if (error?.response?.data?.message) {
                errorMessage = error.response.data.message
                    .replace(/body\.title/gi, 'Title')
                    .replace(/body\.projectNumbers/gi, 'Project number')
                    .replace(/body\.image/gi, 'Image')
                    .replace('Validation error:', '')
                    .replace('❌', '')
                    .trim();
            }
            
            addNotification(errorMessage, 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = (item: Achievement) => {
        setDeleteConfirmation({ show: true, item });
    };

    const confirmDelete = async () => {
        const item = deleteConfirmation.item;
        if (!item) return;

        try {
            await deleteData(`/statistic/project/${item.id}`);
            addNotification('Achievement deleted successfully', 'success');
            setDeleteConfirmation({ show: false, item: null });
            await fetchAchievements();
        } catch (error: any) {
            console.error('Error deleting achievement:', error);
            let errorMessage = error?.response?.data?.message || error?.message || 'Failed to delete';
            errorMessage = errorMessage.replace('❌', '').trim();
            addNotification(errorMessage, 'error');
            setDeleteConfirmation({ show: false, item: null });
        }
    };

    const cancelDelete = () => {
        setDeleteConfirmation({ show: false, item: null });
    };

    /* --- Achievement Item Display --- */
    const AchievementItem: React.FC<{ item: Achievement; index: number }> = ({ item, index }) => {
        console.log('Rendering AchievementItem:',process.env.NEXT_PUBLIC_IMG_API_URL, item.image);
        const isReversed = index % 2 !== 0;

        const metricBlock = (
            <div className="p-8 border-2 rounded-xl shadow-md bg-gradient-to-br from-white to-green-50 flex flex-col justify-center text-center h-full" style={{ borderColor: THEME_COLOR + '33' }}>
                <p className="text-5xl font-extrabold mb-2" style={{ color: THEME_COLOR }}>{item.projectNumbers}</p>
                <p className="text-xl font-semibold text-gray-700">{item.title}</p>
            </div>
        );

        const imageBlock = (
            <div className="relative border-2 rounded-xl shadow-md overflow-hidden bg-gray-100 h-48">
                <img
                    src={`${process.env.NEXT_PUBLIC_IMG_API_URL}${item.image}`}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        e.currentTarget.src = 'https://via.placeholder.com/300/CCCCCC/FFFFFF?text=No+Image';
                    }}
                />
            </div>
        );

        return (
            <div className="relative p-6 rounded-xl shadow-lg bg-white border border-gray-100 hover:shadow-xl transition">
                <div className="absolute top-4 right-4 z-10 flex space-x-2">
                    <button onClick={() => startEdit(item)} className="text-yellow-600 bg-white hover:bg-yellow-100 p-2 rounded-full shadow transition">
                        <Edit className="w-5 h-5" />
                    </button>
                    <button onClick={() => handleDelete(item)} className="text-red-600 bg-white hover:bg-red-100 p-2 rounded-full shadow transition">
                        <Trash2 className="w-5 h-5" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                    {isReversed ? (
                        <>
                            {imageBlock}
                            {metricBlock}
                        </>
                    ) : (
                        <>
                            {metricBlock}
                            {imageBlock}
                        </>
                    )}
                </div>
            </div>
        );
    };

    const isEditingMode = isAdding || editingItem !== null;

    return (
        <div className="p-6 md:p-10 bg-gray-50 min-h-screen">
            {/* Notification Toasts */}
            <div className="fixed top-5 right-5 z-50 flex flex-col gap-2">
                {notifications.map((n,index)=> <NotificationToast key={index} notification={n} onClose={removeNotification} />)}
            </div>

            <div className="flex justify-between items-center pb-6 border-b border-gray-200 mb-8">
                <h1 className="text-3xl font-extrabold text-gray-900 flex items-center">
                    <BarChart3 className="w-8 h-8 mr-3" style={{ color: THEME_COLOR }} /> 
                    Achievements Management
                </h1>
                <div className="flex items-center gap-3">
                    {achievements.length >= 4 && (
                        <span className="text-sm text-gray-500 font-medium">
                            Maximum limit reached (4/4)
                        </span>
                    )}
                    <button
                        onClick={startAdd}
                        disabled={isEditingMode || achievements.length >= 4}
                        className="px-4 py-2 text-white font-semibold rounded-lg shadow-md transition flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                        style={THEME_STYLE}
                    >
                        <Plus className="w-5 h-5 mr-1" /> Add New Achievement
                    </button>
                </div>
            </div>

            {isEditingMode && formData && (
                <AchievementForm
                    formData={formData}
                    isAdding={isAdding}
                    imageFile={imageFile}
                    onFormChange={handleFormChange}
                    onImageChange={handleImageChange}
                    onSave={handleSave}
                    onCancel={handleCancel}
                    isLoading={isLoading}
                />
            )}

            {!isEditingMode && (
                isFetching ? (
                    <div className="flex items-center justify-center py-20">
                        <Loader2 className="w-12 h-12 animate-spin text-[#3DB246]" />
                        <span className="ml-4 text-gray-600 text-lg">Loading achievements...</span>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {achievements.length === 0 ? (
                            <div className="text-center p-12 bg-white rounded-xl shadow-lg border-2 border-dashed border-gray-200">
                                <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                                <p className="text-lg font-semibold text-gray-700">No achievements added yet.</p>
                                <p className="text-sm text-gray-500">Click "Add New Achievement" to begin.</p>
                            </div>
                        ) : (
                            achievements.map((item, index) => (
                                <AchievementItem key={item.id} item={item} index={index} />
                            ))
                        )}
                    </div>
                )
            )}

            {/* Delete Confirmation Modal */}
            {deleteConfirmation.show && (
                <div className="fixed inset-0 bg-black/50 bg-opacity-20 z-[200] flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 border-2 border-red-200">
                        <div className="flex items-center gap-3 mb-4">
                            <AlertTriangle className="w-6 h-6 text-red-500" />
                            <h3 className="text-lg font-bold text-gray-900">
                                Delete "{deleteConfirmation.item?.title}"?
                            </h3>
                        </div>

                        <p className="text-sm text-gray-600 mb-6">
                            This will permanently delete this achievement. This action cannot be undone.
                        </p>

                        <div className="flex gap-3">
                            <button
                                onClick={cancelDelete}
                                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="flex-1 px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AchievementsCRUD;
