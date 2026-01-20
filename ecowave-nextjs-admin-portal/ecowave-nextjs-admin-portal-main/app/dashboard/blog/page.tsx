'use client';
import React, { useState, useCallback, useEffect } from 'react';
import { FileText, Plus, Loader2 } from 'lucide-react';
import { postData, updateData, deleteData } from '@/services/userService';
import { 
    NotificationContainer, 
    DeleteConfirmationModal, 
    LoadingState, 
    EmptyState, 
    PageHeader
} from '@/components/ui';
import { BlogCard } from '@/components/blog/BlogCard';
import { BlogForm } from '@/components/blog/BlogForm';
import { BlogData, DeleteConfirmation, INITIAL_BLOG_STATE } from '@/components/blog/types';
import { useBlogs } from '@/components/blog/hooks/useBlogs';
import { buildBlogFormData } from '@/components/blog/utils/buildFormData';
import { Notification } from '@/components/ui/NotificationToast';
import { THEME_STYLE } from '@/lib/constants';

const BlogManagementPage: React.FC = () => {
    const { blogs, isFetching, fetchBlogs } = useBlogs();
    const [isAdding, setIsAdding] = useState(false);
    const [editingItem, setEditingItem] = useState<BlogData | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [tocInput, setTocInput] = useState('');
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [deleteConfirmation, setDeleteConfirmation] = useState<DeleteConfirmation>({ show: false, item: null });
    const [formData, setFormData] = useState<BlogData>(INITIAL_BLOG_STATE);

    useEffect(() => {
        fetchBlogs().catch(() => addNotification('Failed to load blogs', 'error'));
    }, [fetchBlogs]);

    const addNotification = (message: string, type: 'success' | 'error') => {
        setNotifications(prev => [...prev, { id: Date.now(), message, type }]);
    };

    const removeNotification = useCallback((id: number) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    }, []);

    const startAdd = () => {
        setFormData(INITIAL_BLOG_STATE);
        setEditingItem(null);
        setIsAdding(true);
    };

    const startEdit = (item: BlogData) => {
        console.log('🔧 Editing blog, hero_image:', item.hero_image);
        setFormData({ ...item });
        setEditingItem(item);
        setIsAdding(false);
    };

    const handleCancel = () => {
        setFormData(INITIAL_BLOG_STATE);
        setEditingItem(null);
        setIsAdding(false);
        setTocInput('');
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSectionChange = (section: 'introduction' | 'descriptionSection', field: 'title' | 'description', value: string) => {
        setFormData(prev => ({
            ...prev,
            [section]: { ...prev[section], [field]: value }
        }));
    };

    const handleTocAction = (action: 'add' | 'remove', index?: number) => {
        if (action === 'add' && tocInput.trim()) {
            setFormData(prev => ({ ...prev, tableOfContents: [...prev.tableOfContents, tocInput.trim()] }));
            setTocInput('');
        } else if (action === 'remove' && index !== undefined) {
            setFormData(prev => ({ ...prev, tableOfContents: prev.tableOfContents.filter((_, i) => i !== index) }));
        }
    };

    const handleImageChange = (file: File | null) => {
        setFormData(prev => ({ ...prev, hero_image: file }));
    };

    const handlePublishToggle = () => {
        setFormData(prev => ({ ...prev, isPublished: !prev.isPublished }));
    };

    const handleSave = async () => {
        if (!formData.title.trim() || !formData.authorName.trim() || !formData.category.trim()) {
            return addNotification('Please fill in all required fields', 'error');
        }

        setIsLoading(true);
        try {
            const payload = buildBlogFormData(formData, editingItem);

            if (editingItem && (editingItem.slug || editingItem.id)) {
                await updateData(`/blog/${editingItem.slug || editingItem.id}`, payload);
                addNotification('Blog updated successfully!', 'success');
            } else {
                await postData('/blog', payload);
                addNotification('Blog created successfully!', 'success');
            }

            await fetchBlogs();
            handleCancel();
        } catch (error) {
            console.error('Error saving blog:', error);
            
            let errorMessage = 'Failed to save blog';
            if (error && typeof error === 'object' && 'response' in error) {
                const err = error as { response?: { data?: { message?: string } } };
                if (err.response?.data?.message) {
                    errorMessage = err.response.data.message
                        .replace(/body\./gi, '')
                        .replace('Validation error:', '')
                        .replace('❌', '')
                        .trim();
                }
            }
            
            addNotification(errorMessage, 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = (item: BlogData) => {
        setDeleteConfirmation({ show: true, item });
    };

    const confirmDelete = async () => {
        const item = deleteConfirmation.item;
        if (!item || !(item.slug || item.id)) return;

        try {
            await deleteData(`/blog/${item.slug || item.id}`);
            addNotification('Blog deleted successfully', 'success');
            setDeleteConfirmation({ show: false, item: null });
            await fetchBlogs();
        } catch (error) {
            console.error('Error deleting blog:', error);
            let errorMessage = 'Failed to delete';
            if (error && typeof error === 'object') {
                const err = error as { response?: { data?: { message?: string } }; message?: string };
                errorMessage = err.response?.data?.message || err.message || 'Failed to delete';
            }
            errorMessage = errorMessage.replace('❌', '').trim();
            addNotification(errorMessage, 'error');
            setDeleteConfirmation({ show: false, item: null });
        }
    };

    const cancelDelete = () => {
        setDeleteConfirmation({ show: false, item: null });
    };

    const isEditingMode = isAdding || editingItem !== null;

    return (
        <div className="p-6 md:p-10 bg-gray-50 min-h-screen">
            <NotificationContainer notifications={notifications} onClose={removeNotification} />

            <PageHeader 
                icon={FileText}
                title="Blog Management"
                buttonLabel="Create New Post"
                onButtonClick={startAdd}
                buttonDisabled={isEditingMode}
            />

            {isEditingMode ? (
                <BlogForm
                    formData={formData}
                    isAdding={isAdding}
                    onInputChange={handleInputChange}
                    onSectionChange={handleSectionChange}
                    onTocAction={handleTocAction}
                    onImageChange={handleImageChange}
                    onPublishToggle={handlePublishToggle}
                    onSave={handleSave}
                    onCancel={handleCancel}
                    isLoading={isLoading}
                    tocInput={tocInput}
                    setTocInput={setTocInput}
                />
            ) : (
                isFetching ? (
                    <LoadingState message="Loading blogs..." />
                ) : blogs.length === 0 ? (
                    <EmptyState 
                        icon={FileText}
                        title="No blog posts added yet"
                        description="Click &quot;Create New Post&quot; to begin."
                    />
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {blogs.map((blog, index) => (
                            <BlogCard
                                key={blog.slug || blog.id || index}
                                blog={blog}
                                onEdit={startEdit}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                )
            )}

            <DeleteConfirmationModal
                show={deleteConfirmation.show}
                title={`Delete "${deleteConfirmation.item?.title || "Blog Post"}"?`}
                message="This will permanently delete this blog post. This action cannot be undone."
                onConfirm={confirmDelete}
                onCancel={cancelDelete}
            />

        </div>
    );
};

export default BlogManagementPage;