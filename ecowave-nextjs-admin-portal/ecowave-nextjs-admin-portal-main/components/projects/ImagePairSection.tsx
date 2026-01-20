'use client';
import React from 'react';
import { Plus, X, Upload, RotateCcw, Trash2 } from 'lucide-react';
import { ImagePair, ExistingPairUpdate } from './types';
import { THEME_STYLE } from '@/lib/constants';

interface ImagePairSectionProps {
    existingImagePairs: Array<{ id?: string; beforeId?: string; afterId?: string; beforeImage?: string; afterImage?: string }>;
    existingPairUpdates: ExistingPairUpdate[];
    imagePairs: ImagePair[];
    onAddPair: () => void;
    onRemovePair: (index: number) => void;
    onBeforeImageChange: (index: number, e: React.ChangeEvent<HTMLInputElement>) => void;
    onAfterImageChange: (index: number, e: React.ChangeEvent<HTMLInputElement>) => void;
    onExistingBeforeChange: (index: number, e: React.ChangeEvent<HTMLInputElement>) => void;
    onExistingAfterChange: (index: number, e: React.ChangeEvent<HTMLInputElement>) => void;
    onToggleRemove: (index: number) => void;
}

export const ImagePairSection: React.FC<ImagePairSectionProps> = ({
    existingImagePairs,
    existingPairUpdates,
    imagePairs,
    onAddPair,
    onRemovePair,
    onBeforeImageChange,
    onAfterImageChange,
    onExistingBeforeChange,
    onExistingAfterChange,
    onToggleRemove,
}) => {
    return (
        <div className="mb-6">
            <div className="flex justify-between items-center mb-3 border-b pb-2">
                <h4 className="text-lg font-semibold text-gray-700">Before/After Image Pairs</h4>
                <button
                    type="button"
                    onClick={onAddPair}
                    className="px-3 py-1.5 text-sm font-semibold text-white rounded-lg transition hover:opacity-90 flex items-center gap-1"
                    style={THEME_STYLE}
                >
                    <Plus className="w-4 h-4" /> Add Image Pair
                </button>
            </div>

            {existingImagePairs.length > 0 && (
                <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {existingImagePairs.map((pair, idx) => (
                        <div 
                            key={`existing-${idx}`} 
                            className={`p-3 rounded-lg border relative transition-all duration-300 ${
                                existingPairUpdates[idx]?.remove 
                                    ? 'bg-gray-100 border-red-200 opacity-60 grayscale' 
                                    : 'bg-white border-gray-200'
                            }`}
                        >
                            <p className="text-xs font-semibold text-gray-600 mb-2 flex items-center justify-between">
                                <span>Existing Pair {idx + 1}</span>
                                <button
                                    type="button"
                                    onClick={() => onToggleRemove(idx)}
                                    className={`p-2 rounded-full border transition cursor-pointer ${
                                        existingPairUpdates[idx]?.remove 
                                            ? 'bg-red-50 border-red-200 text-red-600' 
                                            : 'bg-gray-50 border-gray-200 text-gray-600'
                                    }`}
                                    title={existingPairUpdates[idx]?.remove ? 'Undo remove' : 'Remove pair'}
                                >
                                    {existingPairUpdates[idx]?.remove ? (
                                        <RotateCcw className="w-4 h-4" />
                                    ) : (
                                        <Trash2 className="w-4 h-4" />
                                    )}
                                </button>
                            </p>
                            <div className="grid grid-cols-2 gap-3 text-xs text-gray-700">
                                <div className="space-y-2">
                                    <p className="font-semibold mb-1">Before</p>
                                    {existingPairUpdates[idx]?.beforePreview ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img 
                                            src={existingPairUpdates[idx]?.beforePreview} 
                                            alt={`Before ${idx + 1}`} 
                                            className="w-full h-28 object-cover rounded border" 
                                        />
                                    ) : pair.beforeImage ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img 
                                            src={pair.beforeImage} 
                                            alt={`Before ${idx + 1}`} 
                                            className="w-full h-28 object-cover rounded border" 
                                        />
                                    ) : (
                                        <p className="text-gray-400">Not available</p>
                                    )}
                                    <label className="cursor-pointer inline-flex items-center gap-2 text-white text-xs font-semibold py-1.5 px-3 rounded" style={THEME_STYLE}>
                                        <Upload className="w-3 h-3" /> Replace Before
                                        <input 
                                            type="file" 
                                            className="hidden" 
                                            accept="image/*" 
                                            onChange={(e) => onExistingBeforeChange(idx, e)} 
                                        />
                                    </label>
                                    {existingPairUpdates[idx]?.beforeFile && (
                                        <p className="text-[11px] text-green-600">
                                            Selected: {existingPairUpdates[idx]?.beforeFile?.name}
                                        </p>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <p className="font-semibold mb-1">After</p>
                                    {existingPairUpdates[idx]?.afterPreview ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img 
                                            src={existingPairUpdates[idx]?.afterPreview} 
                                            alt={`After ${idx + 1}`} 
                                            className="w-full h-28 object-cover rounded border" 
                                        />
                                    ) : pair.afterImage ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img 
                                            src={pair.afterImage} 
                                            alt={`After ${idx + 1}`} 
                                            className="w-full h-28 object-cover rounded border" 
                                        />
                                    ) : (
                                        <p className="text-gray-400">Not available</p>
                                    )}
                                    <label className="cursor-pointer inline-flex items-center gap-2 text-white text-xs font-semibold py-1.5 px-3 rounded" style={THEME_STYLE}>
                                        <Upload className="w-3 h-3" /> Replace After
                                        <input 
                                            type="file" 
                                            className="hidden" 
                                            accept="image/*" 
                                            onChange={(e) => onExistingAfterChange(idx, e)} 
                                        />
                                    </label>
                                    {existingPairUpdates[idx]?.afterFile && (
                                        <p className="text-[11px] text-green-600">
                                            Selected: {existingPairUpdates[idx]?.afterFile?.name}
                                        </p>
                                    )}
                                </div>
                            </div>
                            {existingPairUpdates[idx]?.remove && (
                                <p className="mt-2 text-xs text-red-600 font-semibold">Marked for removal</p>
                            )}
                        </div>
                    ))}
                </div>
            )}
            
            {imagePairs.map((pair, index) => (
                <div key={index} className="p-4 mb-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex justify-between items-center mb-3">
                        <h5 className="text-sm font-semibold text-gray-700">Image Pair {index + 1}</h5>
                        {imagePairs.length > 1 && (
                            <button
                                type="button"
                                onClick={() => onRemovePair(index)}
                                className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition"
                                title="Remove this pair"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="cursor-pointer text-white font-semibold py-2 px-4 rounded-lg shadow transition flex items-center text-sm hover:opacity-90 w-fit" style={THEME_STYLE}>
                                <Upload className="w-4 h-4 mr-2" /> Before Image
                                <input 
                                    type="file" 
                                    className="hidden" 
                                    accept="image/*" 
                                    onChange={(e) => onBeforeImageChange(index, e)} 
                                />
                            </label>
                            {pair.beforeImage && (
                                <p className="mt-1 text-xs text-green-600 font-medium">
                                    Selected: {pair.beforeImage.name}
                                </p>
                            )}
                        </div>
                        <div>
                            <label className="cursor-pointer text-white font-semibold py-2 px-4 rounded-lg shadow transition flex items-center text-sm hover:opacity-90 w-fit" style={THEME_STYLE}>
                                <Upload className="w-4 h-4 mr-2" /> After Image
                                <input 
                                    type="file" 
                                    className="hidden" 
                                    accept="image/*" 
                                    onChange={(e) => onAfterImageChange(index, e)} 
                                />
                            </label>
                            {pair.afterImage && (
                                <p className="mt-1 text-xs text-green-600 font-medium">
                                    Selected: {pair.afterImage.name}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

