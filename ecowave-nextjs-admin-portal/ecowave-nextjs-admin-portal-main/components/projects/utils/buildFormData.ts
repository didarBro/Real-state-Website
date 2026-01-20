import { ProjectItem, ImagePair, ExistingPairUpdate } from '../types';

export const buildProjectFormData = (
    data: ProjectItem,
    files: { hero_image: File | null; imagePairs: ImagePair[]; existingPairUpdates: ExistingPairUpdate[] },
    editingItem: ProjectItem | null
): FormData => {
    const payload = new FormData();
    
    const valueOrExisting = (value: string | undefined | null, key: keyof ProjectItem) => {
        if (typeof value === 'string' && value.trim() !== '') return value;
        const fallback = editingItem?.[key];
        return typeof fallback === 'string' ? fallback : '';
    };

    // Append text fields
    payload.append('title', data.title || '');
    payload.append('type', data.type || '');
    payload.append('projectType', data.projectType || '');
    const featureVal = data.feature ? '1' : '0';
    payload.append('feature', featureVal);
    payload.append('description', data.description || '');
    payload.append('location', data.location || '');
    payload.append('year', valueOrExisting(data.year, 'year'));
    payload.append('area', valueOrExisting(data.area, 'area'));
    payload.append('client', valueOrExisting(data.client, 'client'));
    payload.append('projectOverview', valueOrExisting(data.projectOverview, 'projectOverview'));
    
    // Handle keyFeatures - send as JSON if it's an array
    if (Array.isArray(data.keyFeatures) && data.keyFeatures.length > 0) {
        payload.append('keyFeatures', JSON.stringify(data.keyFeatures));
    } else if (typeof data.keyFeatures === 'string' && (data.keyFeatures as string).trim()) {
        payload.append('keyFeatures', data.keyFeatures);
    } else {
        const existingFeatures = editingItem?.keyFeatures;
        if (Array.isArray(existingFeatures) && existingFeatures.length > 0) {
            payload.append('keyFeatures', JSON.stringify(existingFeatures));
        } else if (typeof existingFeatures === 'string' && (existingFeatures as string).trim()) {
            payload.append('keyFeatures', existingFeatures);
        } else {
            payload.append('keyFeatures', '');
        }
    }
    
    payload.append('duration', valueOrExisting(data.duration, 'duration'));
    
    // Append testimonial section
    payload.append('testimonial', JSON.stringify({
        title: valueOrExisting(data.testimonialTitle, 'testimonialTitle'),
        description: valueOrExisting(data.testimonialDescription, 'testimonialDescription'),
        videos: data.testimonialVideos || []
    }));

    // Append hero image only if a new file is selected
    if (files.hero_image) {
        payload.append('hero_image', files.hero_image);
    }

    // Handle image pairs
    const { existingPairUpdates, imagePairs } = files;
    const updatedExistingPairs = existingPairUpdates.filter(p => 
        !p.remove && p.id && p.beforeFile && p.afterFile
    );
    
    const removalIds = existingPairUpdates
        .filter(p => p.remove && p.id)
        .map(p => p.id as string);
    
    let pairIndex = 0;

    const appendPair = (pair: { id?: string; beforeFile?: File | null; afterFile?: File | null; beforeImage?: File | null; afterImage?: File | null }, index: number, isUpdate = false) => {
        if (pair.id) {
            payload.append(`imagePair_${index}_id`, pair.id);
        }
        
        const beforeFile = pair.beforeFile || pair.beforeImage;
        const afterFile = pair.afterFile || pair.afterImage;
        
        if (beforeFile) {
            payload.append(`imagePair_${index}_beforeImage`, beforeFile);
        }
        
        if (afterFile) {
            payload.append(`imagePair_${index}_afterImage`, afterFile);
        }
        
        if (isUpdate && pair.id && beforeFile && afterFile) {
            payload.append(`imagePair_${index}_updateBefore`, 'true');
            payload.append(`imagePair_${index}_updateAfter`, 'true');
        }
    };

    // Process updated existing pairs
    updatedExistingPairs.forEach((pair) => {
        appendPair(pair, pairIndex, true);
        pairIndex++;
    });

    // Process new image pairs
    const completePairs = imagePairs.filter(pair => pair.beforeImage && pair.afterImage);
    completePairs.forEach((pair) => {
        appendPair(pair, pairIndex, false);
        pairIndex++;
    });

    // Handle removals
    if (removalIds.length > 0) {
        const removalJson = JSON.stringify(removalIds);
        const removalComma = removalIds.join(',');
        
        payload.append('removeImagePairIds', removalJson);
        payload.append('removeImages', removalJson);
        payload.append('deleteImagePairIds', removalJson);
        payload.append('removeImagePairIds_comma', removalComma);
        payload.append('removeImagePairs', removalComma);
        
        removalIds.forEach(id => {
            payload.append('removeImagePairIds[]', id);
            payload.append('removeImages[]', id);
            payload.append('deletedImagePairIds[]', id);
            payload.append('deleteImagePairIds[]', id);
            payload.append('removeImagePairId', id);
        });
    }

    return payload;
};

