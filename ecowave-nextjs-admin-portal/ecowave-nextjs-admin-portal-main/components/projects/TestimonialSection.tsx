'use client';
import React from 'react';
import { Plus, X, BookOpen, Info } from 'lucide-react';
import { ProjectItem } from './types';
import { THEME_STYLE } from '@/lib/constants';

interface TestimonialSectionProps {
    formData: ProjectItem;
    onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
}

export const TestimonialSection: React.FC<TestimonialSectionProps> = ({ formData, onFormChange }) => {
    return (
        <div className="mb-6 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <h4 className="text-lg font-semibold text-gray-700 mb-4 border-b pb-2">Testimonial Section</h4>
            <div className="relative w-full mb-6 group">
                <input
                    type="text"
                    name="testimonialTitle"
                    value={formData.testimonialTitle || ''}
                    onChange={onFormChange}
                    className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-green-500 peer"
                    placeholder=" "
                />
                <label className="pointer-events-none absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-left peer-focus:start-0 peer-focus:text-green-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                    <BookOpen className="w-4 h-4 inline mr-1" />
                    Testimonial Title
                </label>
            </div>
            <div className="relative w-full mb-6 group">
                <textarea
                    name="testimonialDescription"
                    value={formData.testimonialDescription || ''}
                    onChange={onFormChange}
                    rows={3}
                    className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-green-500 peer resize-none"
                    placeholder=" "
                />
                <label className="pointer-events-none absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-left peer-focus:start-0 peer-focus:text-green-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                    <Info className="w-4 h-4 inline mr-1" />
                    Testimonial Description
                </label>
            </div>
            
            {/* Testimonial Videos */}
            <div className="mt-4">
                <div className="flex justify-between items-center mb-3">
                    <h5 className="text-sm font-semibold text-gray-700">Testimonial Videos</h5>
                    <button
                        type="button"
                        onClick={() => {
                            const videos = formData.testimonialVideos || [];
                            const event = {
                                target: {
                                    name: 'testimonialVideos',
                                    value: [...videos, { videoUrl: '', thumbnail_url: '' }]
                                }
                            } as unknown as React.ChangeEvent<HTMLInputElement>;
                            onFormChange(event);
                        }}
                        className="px-3 py-1.5 text-xs font-semibold text-white rounded-lg transition hover:opacity-90 flex items-center gap-1"
                        style={THEME_STYLE}
                    >
                        <Plus className="w-3 h-3" /> Add Video
                    </button>
                </div>
                
                {(formData.testimonialVideos || []).map((video, index) => (
                    <div key={index} className="p-3 mb-3 bg-white rounded-lg border border-gray-200">
                        <div className="flex justify-between items-center mb-2">
                            <p className="text-xs font-semibold text-gray-600">Video {index + 1}</p>
                            <button
                                type="button"
                                onClick={() => {
                                    const videos = formData.testimonialVideos || [];
                                    const event = {
                                        target: {
                                            name: 'testimonialVideos',
                                            value: videos.filter((_, i) => i !== index)
                                        }
                                    } as unknown as React.ChangeEvent<HTMLInputElement>;
                                    onFormChange(event);
                                }}
                                className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition"
                                title="Remove video"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="space-y-3">
                            <div className="relative w-full group">
                                <input
                                    type="text"
                                    value={video.videoUrl}
                                    onChange={(e) => {
                                        const videos = [...(formData.testimonialVideos || [])];
                                        videos[index] = { ...videos[index], videoUrl: e.target.value };
                                        const event = {
                                            target: {
                                                name: 'testimonialVideos',
                                                value: videos
                                            }
                                        } as unknown as React.ChangeEvent<HTMLInputElement>;
                                        onFormChange(event);
                                    }}
                                    className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-green-500 peer"
                                    placeholder=" "
                                />
                                <label className="pointer-events-none absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-left peer-focus:start-0 peer-focus:text-green-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                                    <Info className="w-4 h-4 inline mr-1" />
                                    Video URL
                                </label>
                            </div>
                            <div className="relative w-full group">
                                <input
                                    type="text"
                                    value={video.thumbnail_url}
                                    onChange={(e) => {
                                        const videos = [...(formData.testimonialVideos || [])];
                                        videos[index] = { ...videos[index], thumbnail_url: e.target.value };
                                        const event = {
                                            target: {
                                                name: 'testimonialVideos',
                                                value: videos
                                            }
                                        } as unknown as React.ChangeEvent<HTMLInputElement>;
                                        onFormChange(event);
                                    }}
                                    className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-green-500 peer"
                                    placeholder=" "
                                />
                                <label className="pointer-events-none absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-left peer-focus:start-0 peer-focus:text-green-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                                    <Info className="w-4 h-4 inline mr-1" />
                                    Thumbnail URL
                                </label>
                            </div>
                        </div>
                    </div>
                ))}
                
                {(!formData.testimonialVideos || formData.testimonialVideos.length === 0) && (
                    <p className="text-xs text-gray-500 italic">No videos added yet. Click &quot;Add Video&quot; to add testimonial videos.</p>
                )}
            </div>
        </div>
    );
};

