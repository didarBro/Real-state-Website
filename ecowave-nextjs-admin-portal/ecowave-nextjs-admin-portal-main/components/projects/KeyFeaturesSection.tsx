'use client';
import React, { useCallback } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { THEME_COLOR } from '@/lib/constants';

export interface KeyFeature {
    title: string;
    bulletPoints: string[];
}

interface KeyFeaturesSectionProps {
    features: KeyFeature[];
    onFeaturesChange: (features: KeyFeature[]) => void;
}

export const KeyFeaturesSection: React.FC<KeyFeaturesSectionProps> = ({
    features,
    onFeaturesChange,
}) => {
    const addFeature = useCallback(() => {
        onFeaturesChange([...features, { title: '', bulletPoints: [''] }]);
    }, [features, onFeaturesChange]);

    const removeFeature = useCallback((index: number) => {
        onFeaturesChange(features.filter((_, i) => i !== index));
    }, [features, onFeaturesChange]);

    const updateFeatureTitle = useCallback((index: number, title: string) => {
        const newFeatures = [...features];
        newFeatures[index].title = title;
        onFeaturesChange(newFeatures);
    }, [features, onFeaturesChange]);

    const updateBulletPoint = useCallback((featureIndex: number, bulletIndex: number, text: string) => {
        const newFeatures = [...features];
        newFeatures[featureIndex].bulletPoints[bulletIndex] = text;
        onFeaturesChange(newFeatures);
    }, [features, onFeaturesChange]);

    const addBulletPoint = useCallback((featureIndex: number) => {
        const newFeatures = [...features];
        newFeatures[featureIndex].bulletPoints.push('');
        onFeaturesChange(newFeatures);
    }, [features, onFeaturesChange]);

    const removeBulletPoint = useCallback((featureIndex: number, bulletIndex: number) => {
        const newFeatures = [...features];
        if (newFeatures[featureIndex].bulletPoints.length > 1) {
            newFeatures[featureIndex].bulletPoints = newFeatures[featureIndex].bulletPoints.filter(
                (_, i) => i !== bulletIndex
            );
            onFeaturesChange(newFeatures);
        }
    }, [features, onFeaturesChange]);

    return (
        <div className="mb-6">
            <div className="flex items-center justify-between mb-4 mt-4">
                <h4 className="text-lg font-semibold" style={{ color: THEME_COLOR }}>
                    Key Features
                </h4>
                <button
                    type="button"
                    onClick={addFeature}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                    <Plus size={18} />
                    Add Feature
                </button>
            </div>

            <div className="space-y-6">
                {features.map((feature, featureIndex) => (
                    <div
                        key={featureIndex}
                        className="border border-gray-200 rounded-lg p-4 bg-gray-50"
                    >
                        <div className="flex items-start gap-4 mb-4">
                            <div className="flex-1">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Feature Title
                                </label>
                                <input
                                    type="text"
                                    value={feature.title}
                                    onChange={(e) => updateFeatureTitle(featureIndex, e.target.value)}
                                    placeholder="e.g., LEED Platinum certified"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                />
                            </div>
                            {features.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => removeFeature(featureIndex)}
                                    className="mt-8 p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                                >
                                    <Trash2 size={18} />
                                </button>
                            )}
                        </div>

                        <div className="mb-3">
                            <div className="flex items-center justify-between mb-2">
                                <label className="block text-sm font-medium text-gray-700">
                                    Bullet Points
                                </label>
                                <button
                                    type="button"
                                    onClick={() => addBulletPoint(featureIndex)}
                                    className="flex items-center gap-1 text-sm px-2 py-1 text-green-600 hover:bg-green-50 rounded transition"
                                >
                                    <Plus size={16} />
                                    Add Point
                                </button>
                            </div>

                            <div className="space-y-2">
                                {feature.bulletPoints.map((bullet, bulletIndex) => (
                                    <div key={bulletIndex} className="flex items-center gap-2">
                                        <span className="text-gray-400 text-lg">•</span>
                                        <input
                                            type="text"
                                            value={bullet}
                                            onChange={(e) =>
                                                updateBulletPoint(featureIndex, bulletIndex, e.target.value)
                                            }
                                            placeholder="Enter bullet point"
                                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                        />
                                        {feature.bulletPoints.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeBulletPoint(featureIndex, bulletIndex)}
                                                className="p-1 text-red-600 hover:bg-red-50 rounded transition"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {features.length === 0 && (
                <div className="text-center py-8 border border-dashed border-gray-300 rounded-lg">
                    <p className="text-gray-500 mb-3">No features added yet</p>
                    <button
                        type="button"
                        onClick={addFeature}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                    >
                        <Plus size={18} />
                        Add First Feature
                    </button>
                </div>
            )}
        </div>
    );
};
