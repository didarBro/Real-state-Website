'use client';
import React, { useState, ChangeEvent, useEffect } from 'react';
import { 
    Briefcase, Mail, Phone, MapPin, Edit, Save, 
    X, Loader2, Phone as PhoneIcon, Share2, Facebook, Instagram,
    Youtube, MessageCircle 
} from 'lucide-react';
import { NotificationContainer } from '@/components/ui';
import { useNotifications } from '@/lib/hooks';
import { getData, postData, updateData } from '@/services/userService';
import axios from 'axios';

// --- TypeScript Interfaces ---
interface CompanyData {
    email: string;
    phone: string;
    location: string;
    instagram_url: string;
    facebook_url: string;
    whatsapp: string;
    youtube_url: string;
    _id?: string;
    id?: string;
}

const initialCompanyData: CompanyData = {
    email: '',
    phone: '',
    location: '',
    instagram_url: '',
    facebook_url: '',
    whatsapp: '',
    youtube_url: ''
};

// --- Helper Components ---
interface DisplayRowProps {
    icon: React.ElementType;
    label: string;
    value: string;
}

const DisplayRow: React.FC<DisplayRowProps> = ({ icon: Icon, label, value }) => (
    <div className="flex justify-between items-center py-3 border-b border-gray-100">
        <div className="flex items-center space-x-3">
            <Icon className="w-5 h-5 text-[#3DB246]" />
            <span className="text-sm font-semibold text-gray-600">{label}</span>
        </div>
        <span className="text-base font-medium text-gray-800 break-words text-right">{value}</span>
    </div>
);

interface FormInputProps {
    icon: React.ElementType;
    label: string;
    name: keyof CompanyData;
    value: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    type?: string;
}

const FormInput: React.FC<FormInputProps> = ({ icon: Icon, label, name, value, onChange, type = 'text' }) => (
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

const CompanySettingsPage: React.FC = () => {
    const [companyData, setCompanyData] = useState<CompanyData>(initialCompanyData);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [formData, setFormData] = useState<CompanyData>(initialCompanyData);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isFetching, setIsFetching] = useState<boolean>(true);
    const [activeTab, setActiveTab] = useState<'contact' | 'social'>('contact');
    
    const { notifications, addNotification, removeNotification } = useNotifications();

    useEffect(() => {
        fetchContactInfo();
    }, []);

    const fetchContactInfo = async () => {
        setIsFetching(true);
        try {
            const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/contact-info`);
            console.log('📥 Contact info response:', response);
            
            if (response && response?.data?.data?.contactInfo) {
                setCompanyData(response?.data?.data?.contactInfo);
                setFormData(response?.data?.data?.contactInfo);
            }
        } catch (error) {
            console.error('Error fetching contact info:', error);
        } finally {
            setIsFetching(false);
        }
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = async () => {
        setIsLoading(true);
        try {
            console.log('companyData', companyData);
            if (companyData.id || companyData._id) {
                console.log('📝 Updating contact info...');
                await updateData('/contact-info', formData);
                addNotification('Contact info updated successfully!', 'success');
            } else {
                console.log('➕ Creating contact info...');
                await postData('/contact-info', formData);
                addNotification('✅ Contact info created successfully!', 'success');
            }
            
            setCompanyData(formData);
            setIsEditing(false);
            await fetchContactInfo();
        } catch (error: unknown) {
            console.error('Error saving:', error);
            const err = error as { response?: { data?: { message?: string } }; message?: string };
            const errorMessage = err?.response?.data?.message || err?.message || 'Failed to save contact info';
            addNotification(`${errorMessage}`, 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => {
        setFormData(companyData);
        setIsEditing(false);
    };

    const tabs = [
        { id: 'contact', label: 'Contact Details', icon: PhoneIcon },
        { id: 'social', label: 'Social Links', icon: Share2 },
    ] as const;

    const renderTabContent = () => {
        const dataSet = isEditing ? formData : companyData;

        if (isFetching) {
            return (
                <div className="flex items-center justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin text-[#3db246]" />
                    <span className="ml-3 text-gray-600">Loading contact info...</span>
                </div>
            );
        }

        switch (activeTab) {
            case 'contact':
                return isEditing ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 pt-4">
                        <FormInput icon={Mail} label="Email Address" name="email" value={formData.email} onChange={handleChange} type="email" />
                        <FormInput icon={Phone} label="Phone Number" name="phone" value={formData.phone} onChange={handleChange} />
                        <FormInput icon={MessageCircle} label="WhatsApp" name="whatsapp" value={formData.whatsapp} onChange={handleChange} />
                        <div className="md:col-span-2">
                            <FormInput icon={MapPin} label="Location" name="location" value={formData.location} onChange={handleChange} />
                        </div>
                    </div>
                ) : (
                    <div className="space-y-1 pt-2">
                        <DisplayRow icon={Mail} label="Email Address" value={dataSet.email || 'Not set'} />
                        <DisplayRow icon={Phone} label="Phone Number" value={dataSet.phone || 'Not set'} />
                        <DisplayRow icon={MessageCircle} label="WhatsApp" value={dataSet.whatsapp || 'Not set'} />
                        <DisplayRow icon={MapPin} label="Location" value={dataSet.location || 'Not set'} />
                    </div>
                );
            case 'social':
                return isEditing ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 pt-4">
                        <FormInput icon={Instagram} label="Instagram URL" name="instagram_url" value={formData.instagram_url} onChange={handleChange} />
                        <FormInput icon={Facebook} label="Facebook URL" name="facebook_url" value={formData.facebook_url} onChange={handleChange} />
                        <div className="md:col-span-2">
                            <FormInput icon={Youtube} label="YouTube URL" name="youtube_url" value={formData.youtube_url} onChange={handleChange} />
                        </div>
                    </div>
                ) : (
                    <div className="space-y-1 pt-2">
                        <DisplayRow icon={Instagram} label="Instagram URL" value={dataSet.instagram_url || 'Not set'} />
                        <DisplayRow icon={Facebook} label="Facebook URL" value={dataSet.facebook_url || 'Not set'} />
                        <DisplayRow icon={Youtube} label="YouTube URL" value={dataSet.youtube_url || 'Not set'} />
                    </div>
                );
        }
    };

    return (
        <div className="p-6 md:p-10 bg-gray-50 h-screen">
            <NotificationContainer notifications={notifications} onClose={removeNotification} />

            <div className="flex sticky top-0 bg-gray-50/90 backdrop-blur-sm z-10 justify-between items-center pb-6 border-b border-gray-200 mb-8">
                <h1 className="text-3xl font-extrabold text-gray-900 flex items-center">
                    <Briefcase className="w-8 h-8 text-[#3db246] mr-3" />
                    Company Information
                </h1>
                <div className="flex gap-3">
                    {isEditing ? (
                        <>
                            <button 
                                onClick={handleCancel} 
                                disabled={isLoading} 
                                className="px-6 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg flex items-center transition hover:bg-gray-200 disabled:opacity-50"
                            >
                                <X className="w-5 h-5 mr-2" /> Cancel
                            </button>
                            <button 
                                onClick={handleSave} 
                                disabled={isLoading} 
                                className="px-6 py-2 bg-[#3db246] text-white font-semibold rounded-lg flex items-center transition hover:bg-green-600 disabled:opacity-50"
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Saving...
                                    </>
                                ) : (
                                    <>
                                        <Save className="w-5 h-5 mr-2" /> Save Changes
                                    </>
                                )}
                            </button>
                        </>
                    ) : (
                        <button 
                            onClick={() => setIsEditing(true)} 
                            className="px-6 py-2 bg-[#3db246] text-white font-semibold rounded-lg flex items-center transition hover:bg-green-600"
                        >
                            <Edit className="w-5 h-5 mr-2" /> Edit Contact Info
                        </button>
                    )}
                </div>
            </div>

            <div className="bg-white shadow-2xl rounded-xl overflow-hidden border border-gray-200">
                <div className="border-b border-gray-200 bg-gray-50 p-4">
                    <nav className="flex space-x-4">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`${activeTab === tab.id ? 'bg-[#3db246] text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'} px-4 py-2 font-medium text-sm rounded-lg flex items-center transition duration-150`}
                            >
                                <tab.icon className="w-4 h-4 mr-2" />
                                {tab.label}
                            </button>
                        ))}
                    </nav>
                </div>
                <div className="p-6">
                    {renderTabContent()}
                </div>
            </div>
        </div>
    );
};

export default CompanySettingsPage;
