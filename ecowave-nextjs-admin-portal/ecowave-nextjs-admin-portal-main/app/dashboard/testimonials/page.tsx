'use client';
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X, MessageSquare, User, Briefcase, Star, Loader2, Upload, CheckCircle, AlertTriangle, Quote } from 'lucide-react';
import { getData, postData, updateData, deleteData } from '@/services/userService';

// --- Configuration ---
const THEME_COLOR = '#3DB246';
const THEME_STYLE: React.CSSProperties = { backgroundColor: THEME_COLOR };

// --- TypeScript Definitions ---
interface TestimonialItem {
    id?: number;
    rating: number;
    title: string;
    description: string;
    authorName: string;
    authorRole: string;
    authorImage: string;
}

interface Notification {
    id: number;
    message: string;
    type: 'success' | 'error';
}

interface FormInputProps {
    icon: React.ElementType;
    label: string;
    name: keyof TestimonialItem;
    value: string | number;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    type?: string;
    placeholder?: string;
}

interface StarRatingProps {
    rating: number;
    onRate: (rating: number) => void;
}

interface TestimonialFormProps {
    formData: TestimonialItem;
    isAdding: boolean;
    onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onRate: (rating: number) => void;
    onSave: (data: TestimonialItem, file: File | null) => void;
    onCancel: () => void;
    isLoading: boolean;
}

interface TestimonialCardProps {
    item: TestimonialItem;
    onEdit: (item: TestimonialItem) => void;
    onDelete: (item: TestimonialItem) => void;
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

// --- Star Display ---
const StarDisplay: React.FC<{ count: number; className?: string }> = ({ count, className = "" }) => (
    <div className={`flex space-x-1 ${className}`}>
        {[1, 2, 3, 4, 5].map((star) => (
            <div key={star} className={`relative w-5 h-5 md:w-6 md:h-6 flex items-center justify-center rounded-full ${star <= count ? 'bg-yellow-500/20' : 'bg-gray-700/50'}`}>
                <Star className={`w-3 h-3 md:w-4 md:h-4 ${star <= count ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} />
            </div>
        ))}
    </div>
);

// --- Star Input ---
const StarRatingInput: React.FC<StarRatingProps> = ({ rating, onRate }) => (
    <div className="mb-6">
        <label className="block text-sm text-gray-500 mb-2">Rating (1-5)</label>
        <div className="flex space-x-2">
            {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} type="button" onClick={() => onRate(star)} className="focus:outline-none transition-transform hover:scale-110">
                    <Star className={`w-8 h-8 ${star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                </button>
            ))}
        </div>
    </div>
);

// --- Form Input ---
const FormInput: React.FC<FormInputProps> = ({ icon: Icon, label, name, value, onChange, type = 'text' }) => (
    <div className="relative w-full mb-6 group">
        {type === 'textarea' ? (
            <textarea
                id={name} name={name} value={value} onChange={onChange} rows={3}
                className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-green-500 peer resize-none"
                placeholder=" "
            />
        ) : (
            <input
                type={type} id={name} name={name} value={value} onChange={onChange}
                className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-green-500 peer"
                placeholder=" "
            />
        )}
        <label htmlFor={name} className="pointer-events-none absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-focus:start-0 peer-focus:text-green-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
            <Icon className="w-4 h-4 inline mr-1" />
            {label}
        </label>
    </div>
);

// --- Testimonial Form ---
const TestimonialForm: React.FC<TestimonialFormProps> = ({ formData, isAdding, onFormChange, onRate, onSave, onCancel, isLoading }) => {
    const [imageFile, setImageFile] = useState<File | null>(null);

    useEffect(() => { setImageFile(null); }, [ formData.id]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onload = () => {
                if (reader.result) onFormChange({ target: { name: 'authorImage', value: reader.result as string } } as any);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl border border-gray-200 mb-8 animate-in fade-in zoom-in duration-300">
            <h3 className="text-2xl font-bold mb-6 border-b pb-2" style={{ color: THEME_COLOR }}>
                {isAdding ? `Add New Testimonial` : `Edit Testimonial`}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                <div className="md:col-span-1">
                    <StarRatingInput rating={formData.rating} onRate={onRate} />
                    <FormInput icon={Quote} label="Review Title" name="title" value={formData.title} onChange={onFormChange} />
                    <FormInput icon={MessageSquare} label="Review Content" name="description" value={formData.description} onChange={onFormChange} type="textarea" />
                    <div className="grid grid-cols-2 gap-4">
                        <FormInput icon={User} label="Author Name" name="authorName" value={formData.authorName} onChange={onFormChange} />
                        <FormInput icon={Briefcase} label="Author Role" name="authorRole" value={formData.authorRole} onChange={onFormChange} />
                    </div>
                </div>

                <div className="md:col-span-1 flex flex-col items-center justify-center bg-gray-50 rounded-xl p-6 border-2 border-dashed border-gray-200">
                    <h4 className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wider">Author Photo</h4>
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg mb-6 relative group">
                        <img 
                            src={
                                imageFile 
                                    ? URL.createObjectURL(imageFile) // Preview new upload
                                    : formData.authorImage?.startsWith('http') 
                                        ? formData.authorImage // Already full URL (placeholder or new upload)
                                        : `${process.env.NEXT_PUBLIC_IMG_API_URL || 'http://localhost:5000'}${formData.authorImage}` // Backend image
                            }
                            alt="Preview" 
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                e.currentTarget.src = 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=200&h=200';
                            }}
                        />
                        <div className="absolute inset-0 bg-black/30 hidden group-hover:flex items-center justify-center transition">
                             <User className="text-white w-8 h-8 opacity-50" />
                        </div>
                    </div>
                    <label className="cursor-pointer text-white font-semibold py-2 px-6 rounded-full shadow transition flex items-center text-sm hover:opacity-90 hover:shadow-lg transform hover:-translate-y-0.5" style={THEME_STYLE}>
                        <Upload className="w-4 h-4 mr-2" /> {imageFile ? 'Change Photo' : 'Upload Photo'}
                        <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                    </label>
                    {imageFile && <p className="mt-3 text-xs text-green-600 font-medium bg-green-50 px-3 py-1 rounded-full">Selected: {imageFile.name}</p>}
                </div>
            </div>

            <div className="flex justify-end space-x-4 mt-8 pt-6 border-t">
                <button onClick={onCancel} className="px-6 py-2 bg-gray-100 text-gray-600 font-semibold rounded-lg hover:bg-gray-200 transition flex items-center">
                    <X className="w-5 h-5 mr-1" /> Cancel
                </button>
                <button onClick={() => onSave(formData, imageFile)} disabled={isLoading} className={`px-6 py-2 text-white font-semibold rounded-lg shadow-md transition flex items-center ${isLoading ? 'opacity-70' : 'hover:opacity-90'}`} style={THEME_STYLE}>
                    {isLoading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Save className="w-5 h-5 mr-2" />} {isLoading ? 'Saving...' : 'Save Testimonial'}
                </button>
            </div>
        </div>
    );
};

// --- Testimonial Card ---
const TestimonialCard: React.FC<TestimonialCardProps> = React.memo(({ item, onEdit, onDelete }) => (
    <div className="group relative bg-[#111111] p-8 rounded-2xl border border-gray-800 shadow-xl flex flex-col items-center text-center transition-all duration-300 hover:border-gray-600 hover:-translate-y-1">
        <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
             <button onClick={() => onEdit(item)} className="p-2 bg-gray-800 text-yellow-500 rounded-full hover:bg-gray-700 transition" title="Edit">
                <Edit className="w-4 h-4" />
            </button>
            <button onClick={() => onDelete(item)} className="p-2 bg-gray-800 text-red-500 rounded-full hover:bg-gray-700 transition" title="Delete">
                <Trash2 className="w-4 h-4" />
            </button>
        </div>
        <div className="mb-6"><StarDisplay count={item.rating} /></div>
        <h3 className="text-white text-xl font-semibold mb-3 tracking-wide">{item.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-8 line-clamp-3">"{item.description}"</p>
        <div className="mt-auto flex flex-col items-center">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-gray-700 mb-3">
                <img 
                    src={`${process.env.NEXT_PUBLIC_IMG_API_URL || 'http://localhost:5000'}${item.authorImage}`} 
                    // src={`${item.authorImage}`} 
                    alt={item.authorName} 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=200&h=200';
                    }}
                />
            </div>
            <div className="text-center">
                <p className="text-white text-sm font-bold">{item.authorName}</p>
                <p className="text-gray-500 text-xs mt-0.5">{item.authorRole}</p>
            </div>
        </div>
    </div>
));

// --- Main Container ---
const TestimonialManager: React.FC = () => {
    const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
    const [isAdding, setIsAdding] = useState(false);
    const [editingItem, setEditingItem] = useState<TestimonialItem | null>(null);
    const [formData, setFormData] = useState<TestimonialItem | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [deleteConfirmation, setDeleteConfirmation] = useState<{
        show: boolean;
        item: TestimonialItem | null;
    }>({ show: false, item: null });

    const addNotification = (message: string, type: 'success' | 'error') => {
        setNotifications(prev => [...prev, { id: Date.now(), message, type }]);
    };

    const removeNotification = useCallback((id: number) => setNotifications(prev => prev.filter(n => n.id !== id)), []);

    // Fetch testimonials on mount
    useEffect(() => {
        fetchTestimonials();
    }, []);

    const fetchTestimonials = async () => {
        setIsFetching(true);
        try {
            console.log('📥 Fetching testimonials...');
            const response: any = await getData('/client');
            console.log('📦 Testimonials response:', response);
            
            if (response && response.data) {
                setTestimonials(response.data);
                console.log('✅ Loaded testimonials:', response.data.length);
            } else if (Array.isArray(response)) {
                setTestimonials(response);
            }
        } catch (error) {
            console.error(' Error fetching testimonials:', error);
            addNotification('Failed to load testimonials', 'error');
        } finally {
            setIsFetching(false);
        }
    };

    // Helper: Local ID generation for React state, NOT sent to API on create
    const createNewFormData = (): TestimonialItem => ({
        id: Date.now(),
        rating: 5,
        title: '',
        description: '',
        authorName: '',
        authorRole: '',
        authorImage: '', 
    });

    const startAdd = () => {
        setFormData(createNewFormData());
        setEditingItem(null);
        setIsAdding(true);
    };

    const startEdit = (item: TestimonialItem) => {
        setFormData({ ...item });
        setEditingItem(item);
        setIsAdding(false);
    };

    // --- SAVE LOGIC ---
    const handleSave = useCallback(async (data: TestimonialItem, imageFile: File | null) => {
        // Validate required fields
        if (!data.title.trim() || !data.description.trim() || !data.authorName.trim()) {
            return addNotification('Please fill in all required fields', 'error');
        }
        
        // For NEW testimonials, image is required
        if (!editingItem && !imageFile) {
            return addNotification('Please upload an author image', 'error');
        }
        
        // For UPDATES without new image, warn user
        if (editingItem && !imageFile) {
            console.warn('⚠️ Updating without new image - will keep existing image');
        }
        
        setIsLoading(true);

        try {
            // 1. Construct FormData payload
            const payload = new FormData();
            payload.append('title', data.title);
            payload.append('description', data.description);
            payload.append('rating', data.rating.toString());
            payload.append('authorName', data.authorName);
            payload.append('authorRole', data.authorRole);

            // Handle image - send new file OR existing URL
            if (imageFile) {
                // New image file selected - send the file
                payload.append('authorImage', imageFile);
                console.log('✅ Uploading new image file:', imageFile.name);
            } else if (editingItem && editingItem.authorImage) {
                // Updating without new image - send existing image URL to keep it
                // Create a blob/string to tell backend to keep current image
                const existingImageUrl = editingItem.authorImage;
                payload.append('authorImageUrl', existingImageUrl);
                console.log('ℹ️ Keeping existing image URL:', existingImageUrl);
            }

            // --- DEBUG: View what is being sent ---
            console.group(`🚀 Sending ${editingItem ? 'UPDATE' : 'CREATE'} Request`);
            for (let [key, value] of payload.entries()) {
                console.log(`${key}:`, value instanceof File ? `FILE: ${value.name}` : value);
            }
            console.groupEnd();

            // 2. Call API
            if (editingItem && editingItem.id) {
                // UPDATE existing testimonial
                console.log('📝 Updating testimonial:', editingItem.id);
                await updateData(`/client/${editingItem.id}`, payload);
                addNotification('Testimonial updated successfully!', 'success');
            } else {
                // CREATE new testimonial
                console.log('➕ Creating testimonial...');
                await postData('/client', payload);
                addNotification('Testimonial created successfully!', 'success');
            }
            
            // 3. Refresh testimonials list
            await fetchTestimonials();
            
            // 4. Reset form
            setFormData(null);
            setEditingItem(null);
            setIsAdding(false);
        } catch (error: any) {
            console.error('Error saving testimonial:', error);
            const errorMessage = error?.response?.data?.message || error?.message || 'Failed to save testimonial';
            addNotification(`${errorMessage}`, 'error');
        } finally {
            setIsLoading(false);
        }
    }, [editingItem]);

    const handleDelete = (item: TestimonialItem) => {
        // Show confirmation modal
        setDeleteConfirmation({ show: true, item });
    };

    const confirmDelete = async () => {
        const item = deleteConfirmation.item;
        if (!item) return;

        try {
            console.log('🗑️ Deleting testimonial:', item.id);
            await deleteData(`/client/${item.id}`);
            
            addNotification('Testimonial deleted successfully', 'success');
            
            // Close modal
            setDeleteConfirmation({ show: false, item: null });
            
            // Refresh testimonials list
            await fetchTestimonials();
        } catch (error: any) {
            console.error('Error deleting testimonial:', error);
            const errorMessage = error?.response?.data?.message || error?.message || 'Failed to delete testimonial';
            addNotification(`${errorMessage}`, 'error');
            
            // Close modal even on error
            setDeleteConfirmation({ show: false, item: null });
        }
    };

    const cancelDelete = () => {
        setDeleteConfirmation({ show: false, item: null });
    };

    const isEditing = isAdding || editingItem;
    const formView = useMemo(() => formData && (
        <TestimonialForm 
            formData={formData} 
            isAdding={isAdding} 
            onFormChange={(e) => setFormData(prev => ({ ...prev!, [e.target.name]: e.target.value }))}
            onRate={(rating) => setFormData(prev => ({ ...prev!, rating }))}
            onSave={handleSave} 
            onCancel={() => { setFormData(null); setEditingItem(null); setIsAdding(false); }} 
            isLoading={isLoading} 
        />
    ), [formData, isAdding, isLoading, handleSave]);

    return (
        <div className="p-6 md:p-10 bg-gray-50 min-h-screen font-sans">
            <div className="flex justify-between items-center pb-6 border-b border-gray-200 mb-8">
                <h1 className="text-3xl font-extrabold text-gray-900 flex items-center">
                    <MessageSquare className="w-8 h-8 mr-3" style={{ color: THEME_COLOR }} /> 
                    Testimonials
                </h1>
                <button onClick={startAdd} disabled={!!isEditing} className="px-5 py-2.5 text-white font-bold rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition flex items-center disabled:opacity-50" style={THEME_STYLE}>
                    <Plus className="w-5 h-5 mr-2" /> Add New Review
                </button>
            </div>
            <div className="fixed top-5 right-5 z-50 flex flex-col gap-2">
                {notifications.map((n,index) => <NotificationToast key={index} notification={n} onClose={removeNotification} />)}
            </div>
            <div className="max-w-7xl mx-auto">
                {isEditing ? formView : isFetching ? (
                    <div className="flex items-center justify-center py-20">
                        <Loader2 className="w-12 h-12 animate-spin text-[#3DB246]" />
                        <span className="ml-4 text-gray-600 text-lg">Loading testimonials...</span>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {testimonials.length === 0 ? (
                            <div className="col-span-full text-center p-16 bg-white rounded-2xl shadow-sm border border-dashed border-gray-300">
                                <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                                <p className="text-gray-500">No testimonials yet. Add your first one!</p>
                            </div>
                        ) : (
                            testimonials.map(item => (
                                <TestimonialCard 
                                    key={ item.id} 
                                    item={item} 
                                    onEdit={startEdit} 
                                    onDelete={handleDelete} 
                                />
                            ))
                        )}
                    </div>
                )}
            </div>

            {/* Delete Confirmation Modal */}
            {deleteConfirmation.show && (
                <div className="fixed inset-0 bg-black/50 bg-opacity-20 z-[200] flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 border-2 border-red-200">
                        {/* Title with Icon */}
                        <div className="flex items-center gap-3 mb-4">
                            <AlertTriangle className="w-6 h-6 text-red-500" />
                            <h3 className="text-lg font-bold text-gray-900">
                                Delete "{deleteConfirmation.item?.title || 'Testimonial'}"?
                            </h3>
                        </div>

                        {/* Message */}
                        <p className="text-sm text-gray-600 mb-6">
                            This will permanently delete this testimonial. This action cannot be undone.
                        </p>

                        {/* Buttons */}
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

export default TestimonialManager;