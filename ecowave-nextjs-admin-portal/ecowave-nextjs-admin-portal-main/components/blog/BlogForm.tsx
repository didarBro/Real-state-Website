'use client';
import React, { useRef } from 'react';
import { Type, User, Tag, Calendar, Clock, List, Image as ImageIcon, Plus, X, Loader2, Save } from 'lucide-react';
import { BlogFormProps } from './types';
import { RichEditor } from './RichEditor';
import { FormInput } from '@/components/ui';

const THEME_COLOR = '#3DB246';
const THEME_STYLE: React.CSSProperties = { backgroundColor: THEME_COLOR };

export const BlogForm: React.FC<BlogFormProps> = ({
    formData,
    isAdding,
    onInputChange,
    onSectionChange,
    onTocAction,
    onImageChange,
    onPublishToggle,
    onSave,
    onCancel,
    isLoading,
    tocInput,
    setTocInput
}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const apiUrl = process.env.NEXT_PUBLIC_IMG_API_URL || 'http://localhost:5000';

    return (
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl border border-gray-200 mb-8">
            <div className="flex justify-between items-center mb-6 pb-4 border-b">
                <h3 className="text-2xl font-bold" style={{ color: THEME_COLOR }}>
                    {isAdding ? 'Create New Blog Post' : 'Edit Blog Post'}
                </h3>
                <div className="flex items-center gap-4">
                    <button 
                        onClick={onPublishToggle}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border-2 ${formData.isPublished ? 'bg-green-50 text-[#3db246] border-[#3db246]' : 'bg-gray-50 text-gray-400 border-gray-200'}`}
                    >
                        {formData.isPublished ? 'PUBLISHED' : 'DRAFT'}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Sidebar: Meta Data */}
                <div className="space-y-6">
                    <div className="bg-gray-50 p-6 rounded-xl border space-y-6">
                        <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Metadata</h3>
                        <FormInput 
                            icon={Type} 
                            label="Blog Title" 
                            name="title" 
                            value={formData.title} 
                            onChange={onInputChange} 
                        />
                        <FormInput 
                            icon={User} 
                            label="Author Name" 
                            name="authorName" 
                            value={formData.authorName} 
                            onChange={onInputChange} 
                        />
                        <FormInput 
                            icon={Tag} 
                            label="Category" 
                            name="category" 
                            value={formData.category} 
                            onChange={onInputChange} 
                        />
                        <FormInput 
                            icon={Calendar} 
                            label="Date" 
                            type="date" 
                            name="publicationDate" 
                            value={formData.publicationDate} 
                            onChange={onInputChange} 
                        />
                        <FormInput 
                            icon={Clock} 
                            label="Read Time (min)" 
                            type="number" 
                            name="readingTime" 
                            value={formData.readingTime} 
                            onChange={onInputChange} 
                        />
                    </div>

                    {/* Image Upload */}
                    <div className="bg-gray-50 p-6 rounded-xl border text-center space-y-4">
                        <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Hero Image</h3>
                        <div className="w-full h-32 bg-white rounded-lg overflow-hidden border-2 border-gray-200 mb-4">
                            {formData?.hero_image ? (
                                <>
                                    <img
                                        src={
                                            formData.hero_image instanceof File
                                                ? URL.createObjectURL(formData.hero_image)
                                                : `${apiUrl}${formData.hero_image}`
                                        }
                                        alt="Preview"
                                        className="w-full h-full object-cover"
                                        onLoad={() => console.log('✅ Image loaded successfully')}
                                        onError={(e) => {
                                            console.error('Image failed to load:', e.currentTarget.src);
                                            e.currentTarget.src = 'https://via.placeholder.com/300/CCCCCC/999999?text=Image+Not+Found';
                                        }}
                                    />
                                    <p className="text-xs text-gray-500 mt-1 break-all">
                                        {formData.hero_image instanceof File 
                                            ? `File: ${formData.hero_image.name}` 
                                            : `URL: ${apiUrl}${formData.hero_image}`}
                                    </p>
                                </>
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <ImageIcon className="w-10 h-10 text-gray-300" />
                                </div>
                            )}
                        </div>
                        <button 
                            onClick={() => fileInputRef.current?.click()} 
                            className="text-xs font-bold text-[#3db246] border border-[#3db246] px-4 py-2 rounded-lg hover:bg-green-50 transition-colors w-full"
                        >
                            {formData.hero_image instanceof File 
                                ? formData.hero_image.name 
                                : formData.hero_image 
                                    ? 'Change Image' 
                                    : 'Select Image'}
                        </button>
                        <input 
                            type="file" 
                            ref={fileInputRef} 
                            className="hidden" 
                            accept="image/*" 
                            onChange={(e) => onImageChange(e.target.files?.[0] || null)} 
                        />
                    </div>

                    {/* Table of Contents Manager */}
                    <div className="bg-gray-50 p-6 rounded-xl border space-y-4">
                        <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider flex items-center gap-2">
                            <List size={16}/> Table of Contents
                        </h3>
                        <div className="flex gap-2">
                            <input 
                                className="flex-1 bg-white border border-gray-300 focus:border-[#3db246] outline-none px-3 py-2 text-sm rounded-lg" 
                                placeholder="Add heading..."
                                value={tocInput}
                                onChange={(e) => setTocInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && onTocAction('add')}
                            />
                            <button 
                                onClick={() => onTocAction('add')} 
                                className="p-2 text-white rounded-lg" 
                                style={THEME_STYLE}
                            >
                                <Plus size={20}/>
                            </button>
                        </div>
                        <div className="space-y-2">
                            {formData.tableOfContents.map((t, i) => (
                                <div key={i} className="flex items-center justify-between bg-white p-3 rounded-lg border border-gray-200 group">
                                    <span className="text-sm text-gray-700">{i + 1}. {t}</span>
                                    <button 
                                        onClick={() => onTocAction('remove', i)} 
                                        className="text-gray-400 hover:text-red-500 transition"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main Editor Area */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Rich Editor: Introduction */}
                    <RichEditor 
                        label="Introduction Section" 
                        color="border-green-500" 
                        title={formData.introduction.title}
                        onTitleChange={(v) => onSectionChange('introduction', 'title', v)}
                        content={formData.introduction.description}
                        onContentChange={(v) => onSectionChange('introduction', 'description', v)}
                    />

                    {/* Rich Editor: Main Content */}
                    <RichEditor 
                        label="Main Content Section" 
                        color="border-[#3db246]" 
                        title={formData.descriptionSection.title}
                        onTitleChange={(v) => onSectionChange('descriptionSection', 'title', v)}
                        content={formData.descriptionSection.description}
                        onContentChange={(v) => onSectionChange('descriptionSection', 'description', v)}
                    />
                </div>
            </div>

            {/* Final Action Bar */}
            <div className="flex justify-end space-x-4 mt-8 pt-4 border-t">
                <button 
                    onClick={onCancel} 
                    className="px-6 py-2 bg-gray-300 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-400 transition"
                >
                    <X className="w-5 h-5 inline mr-1" /> Cancel
                </button>
                <button 
                    onClick={onSave} 
                    disabled={isLoading}
                    className={`px-6 py-2 text-white font-semibold rounded-lg shadow-md transition flex items-center ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:opacity-90'}`}
                    style={THEME_STYLE}
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Save className="w-5 h-5 mr-2" />
                            {isAdding ? 'Publish Blog' : 'Update Blog'}
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

