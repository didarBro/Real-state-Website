'use client';
import React, { useState } from 'react';
import { Edit, Trash2, Star } from 'lucide-react';
import { API_BASE_URL } from '@/lib/constants';

interface ProjectItem {
    id: string;
    title: string;
    type: string;
    projectType: string;
    description: string;
    location: string;
    duration: string;
    image?: string;
    backgroundImage?: string;
    client?: string;
    feature?: boolean;
    _apiId?: string;
}

interface ProjectCardProps {
    project: ProjectItem;
    onEdit: (project: ProjectItem) => void;
    onDelete: (id: string, apiId?: string) => void;
}

function getImageUrl(imagePath: string): string {
    if (!imagePath) {
        return 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800';
    }
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
        return imagePath;
    }
    const baseUrl = process.env.NEXT_PUBLIC_IMG_API_URL || 'http://localhost:5000';
    const cleanPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
    return `${baseUrl}${cleanPath}`;
}

export const ProjectCard: React.FC<ProjectCardProps> = React.memo(function ProjectCard({ project, onEdit, onDelete }) {
    const [imageError, setImageError] = useState(false);

    const handleImageError = () => {
        if (!imageError) {
            console.error('Image failed to load:', project.backgroundImage);
            setImageError(true);
        }
    };

    const resolvedImage = project.backgroundImage || (project.image ? getImageUrl(project.image) : '');

    return (
        <div className="relative overflow-hidden rounded-xl shadow-lg bg-white border border-gray-100 transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl group">
            {/* Top Wrapper */}
            <div className="relative h-48 overflow-hidden">
                {/* 1. Image Layer (Scales) */}
                <div className="absolute inset-0 overflow-hidden">
                    <img
                        src={ `${process.env.NEXT_PUBLIC_IMG_API_URL}${project.image}` }
                        alt={project.title}
                        onError={handleImageError}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                </div>
                {/* 2. Text Layer (Static) */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-5 pointer-events-none">
                    <div className="text-white w-full">
                        <div className="flex justify-between items-start mb-1">
                            <p className="text-xs font-bold uppercase tracking-wider text-green-400">{project.type || 'N/A'}</p>
                            {project.feature && (
                                <span className="bg-yellow-400 text-black text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
                                    <Star className="w-2.5 h-2.5 fill-black" /> feature
                                </span>
                            )}
                        </div>
                        <h3 className="text-xl font-bold leading-tight drop-shadow-md">{project.title}</h3>
                    </div>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="p-5">
                <div className="mb-2">
                    <p className="text-xs text-gray-500">Location: {project.location}</p>
                    <p className="text-xs text-gray-500">Client: {project.client}</p>
                </div>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2 h-10">{project.description}</p>
                <div className="flex justify-end space-x-2 pt-2 border-t border-gray-100">
                    <button onClick={() => onEdit(project)} className="p-2 text-gray-500 hover:text-yellow-600 hover:bg-yellow-50 rounded-full transition" title="Edit">
                        <Edit className="w-5 h-5" />
                    </button>
                    <button onClick={() => onDelete(project.id, project._apiId)} className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition" title="Delete">
                        <Trash2 className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
});

