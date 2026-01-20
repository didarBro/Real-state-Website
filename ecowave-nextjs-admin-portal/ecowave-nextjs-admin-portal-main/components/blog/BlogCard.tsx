import React from 'react';
import { Edit, Trash2, Image as ImageIcon, User, Clock, Calendar, Tag } from 'lucide-react';
import { BlogData } from './types';

interface BlogCardProps {
    blog: BlogData;
    onEdit: (blog: BlogData) => void;
    onDelete: (blog: BlogData) => void;
}

export const BlogCard: React.FC<BlogCardProps> = ({ blog, onEdit, onDelete }) => {
    const apiUrl = process.env.NEXT_PUBLIC_IMG_API_URL || 'http://localhost:5000';
console.log('dd',blog)
    return (
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all overflow-hidden group">
            {/* Hero Image */}
            <div className="relative h-48 bg-gray-200 overflow-hidden">
                {blog.hero_image ? (
                    console.log('🖼️ Blog hero_image URL:', blog.hero_image) ,
                    <img
                        src={`${apiUrl}${blog.hero_image}`}
                        // src={`${blog.hero_image}`}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                            e.currentTarget.src = 'https://via.placeholder.com/400x300/E5E7EB/6B7280?text=No+Image';
                        }}
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100">
                        <ImageIcon className="w-16 h-16 text-gray-300" />
                    </div>
                )}
                {/* Action Buttons Overlay */}
                <div className="absolute top-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                        onClick={() => onEdit(blog)} 
                        className="bg-white hover:bg-yellow-50 p-2 rounded-full shadow-lg transition"
                    >
                        <Edit className="w-4 h-4 text-yellow-600" />
                    </button>
                    <button 
                        onClick={() => onDelete(blog)} 
                        className="bg-white hover:bg-red-50 p-2 rounded-full shadow-lg transition"
                    >
                        <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                </div>
                {/* Status Badge */}
                <div className="absolute top-3 left-3">
                    <div className={`px-3 py-1 rounded-full text-xs font-bold shadow-md ${blog.isPublished ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'}`}>
                        {blog.isPublished ? 'PUBLISHED' : 'DRAFT'}
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                {/* Category */}
                {blog.category && (
                    <div className="mb-3">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                            <Tag size={12} className="mr-1" />
                            {blog.category}
                        </span>
                    </div>
                )}

                {/* Title */}
                <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 min-h-14 group-hover:text-[#3db246] transition-colors">
                    {blog.title}
                </h3>

                {/* Excerpt */}
                {blog.introduction?.description && (
                    <p 
                        className="text-sm text-gray-600 line-clamp-2 mb-4" 
                        dangerouslySetInnerHTML={{ 
                            __html: blog.introduction.description.replace(/<[^>]*>/g, '') 
                        }}
                    />
                )}

                {/* Meta Info */}
                <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-1">
                        <User size={14} />
                        <span className="font-medium">{blog.authorName}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                            <Clock size={14} />
                            <span>{blog.readingTime}m</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Calendar size={14} />
                            <span>{new Date(blog.publicationDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

