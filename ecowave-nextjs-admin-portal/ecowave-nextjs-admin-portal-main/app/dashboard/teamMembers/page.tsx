'use client';
import React, { useState, useEffect, useCallback } from 'react';
import {
    User,
    Briefcase,
    Link,
    Trash2,
    Edit,
    Save,
    X,
    Plus,
    Upload,
    Image,
    Loader2,
    Info,
    Users,
} from 'lucide-react';
import { getData, postData, updateData, deleteData } from '@/services/userService';
import { 
    NotificationContainer, 
    FormInput, 
    FormTextarea,
    DeleteConfirmationModal, 
    LoadingState, 
    EmptyState, 
    PageHeader,
    FormActionButtons
} from '@/components/ui';
import { TeamMember, DeleteConfirmation, createNewFormData } from '@/components/teamMembers/types';
import { THEME_COLOR, THEME_STYLE } from '@/lib/constants';
import { Notification } from '@/components/ui/NotificationToast';

/* -------------------- REUSABLE INPUT (for backward compatibility) -------------------- */
const LegacyFormInput = ({ icon: Icon, label, name, value, onChange, type = 'text' }: { icon: React.ComponentType<{ className: string }>; label: string; name: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; type?: string }) => (
    <div className="relative z-0 w-full mb-6 group">
        <input
            type={type}
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#3db246] peer"
            placeholder=" "
        />
        <label
            htmlFor={name}
            className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 z-[-1] origin-[0] peer-focus:start-0 peer-focus:text-[#3db246] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
        >
            <Icon className="w-4 h-4 inline mr-1" />
            {label}
        </label>
    </div>
);

/* -------------------- MEMBER FORM COMPONENT -------------------- */
const MemberForm = ({
    formData,
    isAdding,
    isLoading,
    imageFile,
    handleFormChange,
    handleImageChange,
    handleSave,
    handleCancel,
}: {
    formData: TeamMember | null;
    isAdding: boolean;
    isLoading: boolean;
    imageFile: File | null;
    handleFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    handleImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleSave: () => Promise<void>;
    handleCancel: () => void;
}) => {
    if (!formData) return null;

    return (
        <div className="bg-white p-8 rounded-xl shadow-2xl border border-indigo-200 mb-8">
            <h3 className="text-2xl font-bold text-[#3db246] mb-6 border-b pb-2">
                {isAdding ? 'Add New Team Member' : 'Edit Team Member Details'}
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-10">
                {/* Image Upload */}
                <div className="flex flex-col items-center mb-6 lg:mb-0 border-b lg:border-b-0 lg:border-r border-gray-100 pr-10">
                    <h4 className="font-semibold text-gray-700 mb-3">Profile Photo</h4>
                    <div className="w-32 h-32 rounded-full bg-gray-100 mb-4 flex items-center justify-center overflow-hidden border-4 border-[#c9edcc] shadow-lg">
                        {imageFile || formData?.image ? (
                            <img 
                                src={
                                    imageFile 
                                        ? URL.createObjectURL(imageFile) // Preview new upload
                                        : formData.image?.startsWith('http')
                                            ? formData.image // Full URL
                                            : `${process.env.NEXT_PUBLIC_IMG_API_URL || 'http://localhost:5000'}${formData.image}` // Backend path
                                }
                                alt="Preview" 
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.currentTarget.src = 'https://via.placeholder.com/150/CCCCCC/FFFFFF?text=No+Image';
                                }}
                            />
                        ) : (
                            <Image className="w-10 h-10 text-gray-400" />
                        )}
                    </div>
                    <label className="cursor-pointer bg-[#3db246] text-white font-semibold py-2 px-4 rounded-lg shadow hover:bg-[#35a03d] transition flex items-center text-sm">
                        <Upload className="w-4 h-4 mr-2" />
                        {imageFile ? 'Change Photo' : 'Upload Photo'}
                        <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                    </label>
                    {imageFile && <p className="mt-2 text-xs text-green-600">New: {imageFile.name}</p>}
                </div>

                {/* Details */}
                <div className="lg:col-span-2">
                    <h4 className="font-semibold text-gray-700 mb-3 border-b pb-2">Personal & Professional Info</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
                        <FormInput
                            icon={User}
                            label="Full Name"
                            name="employeeName"
                            value={formData.employeeName}
                            onChange={handleFormChange}
                        />
                        <FormInput
                            icon={Briefcase}
                            label="Designation / Title"
                            name="designation"
                            value={formData.designation}
                            onChange={handleFormChange}
                        />
                    </div>

                    <FormTextarea
                        icon={Info}
                        label="About Member (Short Bio)"
                        name="shortDescription"
                        value={formData.shortDescription}
                        onChange={handleFormChange}
                        rows={3}
                    />

                    <h4 className="text-sm font-semibold text-gray-800 mb-4 border-b pb-2 mt-4 flex items-center">
                        <Link className="w-4 h-4 text-[#3db246] mr-2" />
                        Social Links
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
                        <FormInput
                            icon={Link}
                            label="Facebook URL"
                            name="facebook"
                            value={formData.facebook}
                            onChange={handleFormChange}
                            type="url"
                        />
                        <FormInput
                            icon={Link}
                            label="LinkedIn URL"
                            name="linkedin"
                            value={formData.linkedin}
                            onChange={handleFormChange}
                            type="url"
                        />
                    </div>
                </div>
            </div>

            <FormActionButtons 
                onSave={handleSave} 
                onCancel={handleCancel} 
                isLoading={isLoading}
                saveLabel="Save Member"
            />
        </div>
    );
};

/* -------------------- MAIN CRUD COMPONENT -------------------- */
const TeamMemberCRUD = () => {
    const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
    const [isAdding, setIsAdding] = useState(false);
    const [editingItem, setEditingItem] = useState<TeamMember | null>(null);
    const [formData, setFormData] = useState<TeamMember | null>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [deleteConfirmation, setDeleteConfirmation] = useState<DeleteConfirmation>({ show: false, item: null });

    const addNotification = (message: string, type: 'success' | 'error') => {
        setNotifications(prev => [...prev, { id: Date.now(), message, type }]);
    };

    const removeNotification = useCallback((id: number) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    }, []);

    // Fetch team members on mount
    useEffect(() => {
        fetchTeamMembers();
    }, []);

    const fetchTeamMembers = async () => {
        setIsFetching(true);
        try {
            console.log('📥 Fetching team members...');
            const response: any = await getData('/team-member');
            console.log('📦 Team members response:', response);
            
            if (response && response.data) {
                setTeamMembers(response.data);
                console.log('✅ Loaded team members:', response.data.length);
            } else if (Array.isArray(response)) {
                setTeamMembers(response);
            }
        } catch (error) {
            console.error('Error fetching team members:', error);
            addNotification('Failed to load team members', 'error');
        } finally {
            setIsFetching(false);
        }
    };

    /* -------------------- HANDLERS -------------------- */
    const startAdd = () => {
        setFormData(createNewFormData());
        setImageFile(null);
        setIsAdding(true);
        setEditingItem(null);
    };

    const startEdit = (member: TeamMember) => {
        setFormData({ ...member });
        setImageFile(null);
        setEditingItem(member);
        setIsAdding(false);
    };

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => prev ? { ...prev, [name]: value } : createNewFormData());
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
        }
    };

    const handleSave = async () => {
        if (!formData || !formData.employeeName || !formData.designation) {
            return addNotification('Please fill Name and Designation', 'error');
        }

        // For NEW members, image is required
        if (!editingItem && !imageFile) {
            return addNotification('Please upload a profile photo', 'error');
        }

        setIsLoading(true);
        try {
            const payload = new FormData();
            payload.append('employeeName', formData.employeeName);
            payload.append('designation', formData.designation);
            payload.append('shortDescription', formData.shortDescription);
            payload.append('facebook', formData.facebook);
            payload.append('linkedin', formData.linkedin);

            if (imageFile) {
                payload.append('image', imageFile);
                console.log('✅ Uploading new image file:', imageFile.name);
            } else if (editingItem && editingItem.image) {
                payload.append('imageUrl', editingItem.image);
                console.log('ℹ️ Keeping existing image:', editingItem.image);
            }

            console.group(`🚀 Sending ${editingItem ? 'UPDATE' : 'CREATE'} Request`);
            for (let [key, value] of payload.entries()) {
                console.log(`${key}:`, value instanceof File ? `FILE: ${value.name}` : value);
            }
            console.groupEnd();

            if (editingItem && editingItem.id) {
                console.log('📝 Updating team member:', editingItem.id);
                await updateData(`/team-member/${editingItem.id}`, payload);
                addNotification('Team member updated successfully!', 'success');
            } else {
                console.log('➕ Creating team member...');
                await postData('/team-member', payload);
                addNotification('Team member created successfully!', 'success');
            }

            await fetchTeamMembers();
            setFormData(null);
            setImageFile(null);
            setEditingItem(null);
            setIsAdding(false);
        } catch (error: any) {
            console.error('Error saving team member:', error);
            
            // Parse user-friendly error message
            let errorMessage = 'Failed to save team member';
            
            if (error?.response?.data?.message) {
                const rawMessage = error.response.data.message;
                
                // Convert technical field names to user-friendly ones
                errorMessage = rawMessage
                    .replace(/body\.employeeName/gi, 'Name')
                    .replace(/body\.designation/gi, 'Designation')
                    .replace(/body\.shortDescription/gi, 'Bio/Description')
                    .replace(/body\.image/gi, 'Profile photo')
                    .replace(/body\.facebook/gi, 'Facebook URL')
                    .replace(/body\.linkedin/gi, 'LinkedIn URL')
                    .replace('Validation error:', '')
                    .replace('❌', '')
                    .trim();
            } else if (error?.message) {
                errorMessage = error.message;
            }
            
            addNotification(errorMessage, 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => {
        setEditingItem(null);
        setIsAdding(false);
        setFormData(null);
        setImageFile(null);
    };

    const handleDelete = (member: TeamMember) => {
        setDeleteConfirmation({ show: true, item: member });
    };

    const confirmDelete = async () => {
        const member = deleteConfirmation.item;
        if (!member || !member.id) {
            setDeleteConfirmation({ show: false, item: null });
            return;
        }

        try {
            console.log('🗑️ Deleting team member:', member.id);
            await deleteData(`/team-member/${member.id}`);
            
            addNotification(' Team member deleted successfully', 'success');
            setDeleteConfirmation({ show: false, item: null });
            await fetchTeamMembers();
        } catch (error: unknown) {
            console.error('Error deleting team member:', error);
            
            let errorMessage = 'Failed to delete team member';
            const apiError = error as { response?: { data?: { message?: string } }; message?: string };
            if (apiError?.response?.data?.message) {
                errorMessage = apiError.response.data.message.replace('❌', '').trim();
            } else if (apiError?.message) {
                errorMessage = apiError.message;
            }
            
            addNotification(errorMessage, 'error');
            setDeleteConfirmation({ show: false, item: null });
        }
    };

    const cancelDelete = () => {
        setDeleteConfirmation({ show: false, item: null });
    };

    /* -------------------- MEMBER ROW DISPLAY -------------------- */
    const MemberRow = ({ member }: { member: TeamMember }) => {
        // Helper function to construct proper image URL
        const getImageUrl = (imagePath: string) => {
            if (!imagePath) return 'https://via.placeholder.com/150/CCCCCC/FFFFFF?text=No+Image';
            if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) return imagePath;
            
            const baseUrl = process.env.NEXT_PUBLIC_IMG_API_URL || 'http://localhost:5000';
            const cleanPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
            return `${baseUrl}${cleanPath}`;
        };

        return (
        <div className="flex items-center py-3 px-4 bg-white border-b hover:bg-gray-50 transition duration-150 group">
            <div className="w-10 flex-shrink-0 mr-3">
                <img
                    src={getImageUrl(member.image)}
                    alt={member.employeeName}
                    className="w-10 h-10 object-cover rounded-full border-2 border-[#e6f4e7] group-hover:border-[#3db246] transition"
                    onError={(e) => {
                        e.currentTarget.src = 'https://via.placeholder.com/150/CCCCCC/FFFFFF?text=No+Image';
                    }}
                />
            </div>
            
            <div className="w-36 flex-shrink-0 min-w-0 mr-4">
                <p className="text-base font-bold text-gray-900 truncate">{member.employeeName}</p>
                <p className="text-sm text-[#3db246] truncate">{member.designation}</p>
            </div>
            
            <div className="hidden sm:flex flex-col mx-4 w-28 flex-shrink-0 text-xs min-w-0 justify-center gap-1">
                {member.linkedin ? (
                    <a 
                        href={member.linkedin} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="truncate flex items-center text-blue-600 hover:text-blue-800 hover:underline transition"
                    >
                        <Link className="w-3 h-3 mr-1" /> LinkedIn
                    </a>
                ) : (
                    <span className="truncate flex items-center text-gray-400">
                        <Link className="w-3 h-3 mr-1" /> N/A
                    </span>
                )}
                {member.facebook ? (
                    <a 
                        href={member.facebook} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="truncate flex items-center text-blue-600 hover:text-blue-800 hover:underline transition"
                    >
                        <Link className="w-3 h-3 mr-1" /> Facebook
                    </a>
                ) : (
                    <span className="truncate flex items-center text-gray-400">
                        <Link className="w-3 h-3 mr-1" /> N/A
                    </span>
                )}
            </div>
            
            <p className="hidden md:block text-sm text-gray-600 truncate flex-1 mx-4 min-w-40">
                {member.shortDescription || 'No description provided.'}
            </p>
            
            <div className="flex space-x-1 ml-auto flex-shrink-0 w-16 justify-end">
                <button onClick={() => startEdit(member)} className="text-yellow-600 hover:bg-yellow-100 p-1.5 rounded-lg transition" title="Edit Member">
                    <Edit className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(member)} className="text-red-600 hover:bg-red-100 p-1.5 rounded-lg transition" title="Delete Member">
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>
        </div>
        );
    };

    /* -------------------- RENDER -------------------- */
    return (
        <div className="p-6 md:p-10 bg-gray-50 min-h-screen">
            <NotificationContainer notifications={notifications} onClose={removeNotification} />

            <PageHeader 
                icon={Users}
                title="Manage Team Members"
                buttonLabel="Add New Member"
                onButtonClick={startAdd}
                buttonDisabled={isAdding || editingItem !== null}
            />

            {(isAdding || editingItem !== null) && formData && (
                <MemberForm
                    formData={formData}
                    isAdding={isAdding}
                    isLoading={isLoading}
                    imageFile={imageFile}
                    handleFormChange={handleFormChange}
                    handleImageChange={handleImageChange}
                    handleSave={handleSave}
                    handleCancel={handleCancel}
                />
            )}

            {!(isAdding || editingItem !== null) && (
                isFetching ? (
                    <LoadingState message="Loading team members..." />
                ) : teamMembers.length === 0 ? (
                    <EmptyState 
                        icon={User}
                        title="No team members added yet"
                        description='Click "Add New Member" to begin.'
                    />
                ) : (
                    <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-200">
                        <div className="hidden sm:flex py-3 px-4 border-b bg-gray-100 text-xs font-bold text-gray-700 uppercase tracking-wider">
                            <div className="w-10 flex-shrink-0 mr-3">Photo</div>
                            <div className="w-36 flex-shrink-0 mr-4">Name / Title</div>
                            <div className="mx-4 w-28 flex-shrink-0 text-center">Social Links</div>
                            <div className="hidden md:block mx-4 flex-1 min-w-40">Bio/About</div>
                            <div className="flex-shrink-0 w-16 text-right">Actions</div>
                        </div>

                        <div className="divide-y divide-gray-100">
                            {teamMembers.map((member) => (
                                <MemberRow key={member.id} member={member} />
                            ))}
                        </div>
                    </div>
                )
            )}

            <DeleteConfirmationModal
                show={deleteConfirmation.show}
                title={`Delete "${deleteConfirmation.item?.employeeName}"?`}
                message="This will permanently delete this team member. This action cannot be undone."
                onConfirm={confirmDelete}
                onCancel={cancelDelete}
            />
        </div>
    );
};

export default TeamMemberCRUD;
