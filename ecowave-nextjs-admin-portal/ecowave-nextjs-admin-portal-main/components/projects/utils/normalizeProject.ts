import { ProjectItem } from '../types';
import { getImageUrl } from '../utils';

export const normalizeProjectData = (payload: unknown, item: ProjectItem): ProjectItem => {
    const pick = (obj: unknown, key: string): unknown => {
        return obj && typeof obj === 'object' ? (obj as Record<string, unknown>)[key] : undefined;
    };

    const normalizeProject = (payload: unknown): Record<string, unknown> => {
        let proj = pick(payload, 'project') 
            ?? pick(pick(payload, 'data'), 'project') 
            ?? pick(payload, 'data') 
            ?? payload;
        if (Array.isArray(proj)) proj = proj[0];
        return proj && typeof proj === 'object' ? (proj as Record<string, unknown>) : {};
    };

    const projectData = normalizeProject(payload) as Record<string, unknown> & Partial<ProjectItem> & { testimonial?: unknown; hero_image?: string };

    const getField = (obj: Record<string, unknown>, candidates: string[], fallback: string = ''): string => {
        for (const key of candidates) {
            const val = obj?.[key];
            if (typeof val === 'string') return val;
            if (typeof val === 'number') return String(val);
        }
        return fallback;
    };

    // Parse testimonial
    let testimonialTitle = getField(projectData, ['testimonialTitle'], '');
    let testimonialDescription = getField(projectData, ['testimonialDescription'], '');
    let testimonialVideos: { videoUrl: string; thumbnail_url: string }[] = [];
    
    if (projectData.testimonial) {
        try {
            const testimonial = typeof projectData.testimonial === 'string' 
                ? JSON.parse(projectData.testimonial) 
                : projectData.testimonial;
            testimonialTitle = testimonial.title || testimonialTitle;
            testimonialDescription = testimonial.description || testimonialDescription;
            
            if (Array.isArray(testimonial.videos)) {
                testimonialVideos = testimonial.videos.map((v: Record<string, unknown>) => ({
                    videoUrl: (typeof v.videoUrl === 'string' ? v.videoUrl : '') || '',
                    thumbnail_url: (typeof v.thumbnail_url === 'string' ? v.thumbnail_url : '') || ''
                }));
            }
        } catch (e) {
            console.error('Error parsing testimonial:', e);
        }
    }

    const normalizeImagePath = (path?: unknown) => {
        if (!path) return '';
        if (typeof path === 'string') {
            if (path.startsWith('http://') || path.startsWith('https://')) return path;
            return getImageUrl(path);
        }
        if (typeof path === 'object' && (path as { url?: string }).url) {
            return getImageUrl((path as { url?: string }).url as string);
        }
        return '';
    };

    const extractImagePairs = (payload: {
        beforeAfterImages?: unknown;
        before_after_images?: unknown;
        imagePairs?: unknown;
        beforeAfter?: unknown;
        images?: unknown;
    }): { id?: string; beforeId?: string; afterId?: string; beforeImage?: string; afterImage?: string }[] => {
        let pairs = payload.beforeAfterImages 
            ?? payload.before_after_images 
            ?? payload.imagePairs 
            ?? payload.beforeAfter 
            ?? payload.images 
            ?? [];

        if (typeof pairs === 'string') {
            try {
                pairs = JSON.parse(pairs);
            } catch (e) {
                console.error('Error parsing before/after images:', e);
                pairs = [];
            }
        }

        if (!Array.isArray(pairs)) return [];

        return pairs
            .map((pairItem: unknown) => {
                const pair = pairItem as Record<string, unknown>;
                
                const beforeImageRaw = pair?.beforeImage ?? pair?.before ?? pair?.before_image;
                const beforeImageObj = (typeof beforeImageRaw === 'object' && beforeImageRaw !== null) 
                    ? (beforeImageRaw as Record<string, unknown>) 
                    : {};
                
                const beforePath = typeof beforeImageObj.url === 'string'
                    ? beforeImageObj.url
                    : typeof beforeImageRaw === 'string'
                        ? beforeImageRaw
                        : '';
                
                const beforeId = typeof beforeImageObj.id === 'string' 
                    ? beforeImageObj.id 
                    : typeof beforeImageObj._id === 'string'
                        ? beforeImageObj._id
                        : undefined;
                
                const afterImageRaw = pair?.afterImage ?? pair?.after ?? pair?.after_image;
                const afterImageObj = (typeof afterImageRaw === 'object' && afterImageRaw !== null) 
                    ? (afterImageRaw as Record<string, unknown>) 
                    : {};
                
                const afterPath = typeof afterImageObj.url === 'string'
                    ? afterImageObj.url
                    : typeof afterImageRaw === 'string'
                        ? afterImageRaw
                        : '';
                
                const afterId = typeof afterImageObj.id === 'string' 
                    ? afterImageObj.id 
                    : typeof afterImageObj._id === 'string'
                        ? afterImageObj._id
                        : undefined;
                
                const pairId = typeof pair.id === 'string' 
                    ? pair.id 
                    : typeof pair._id === 'string'
                        ? pair._id
                        : undefined;
                
                return {
                    id: pairId,
                    beforeId,
                    afterId,
                    beforeImage: beforePath ? normalizeImagePath(beforePath) : '',
                    afterImage: afterPath ? normalizeImagePath(afterPath) : ''
                };
            })
            .filter(pair => !!(pair.beforeImage || pair.afterImage));
    };

    const resolvedImage = getField(projectData, ['image', 'hero_image'], item.image || '');
    const resolvedBg = resolvedImage
        ? getImageUrl(resolvedImage)
        : item.backgroundImage;

    return {
        id: getField(projectData, ['id', '_id'], item.id),
        title: getField(projectData, ['title'], item.title),
        type: getField(projectData, ['type'], item.type),
        projectType: getField(projectData, ['projectType', 'project_type'], item.projectType),
        description: getField(projectData, ['description'], item.description),
        location: getField(projectData, ['location'], item.location),
        year: getField(projectData, ['year', 'Year', 'project_year'], item.year || ''),
        area: getField(projectData, ['area', 'Area'], item.area || ''),
        client: getField(projectData, ['client', 'Client'], item.client || ''),
        projectOverview: getField(projectData, ['projectOverview', 'project_overview', 'overview'], item.projectOverview || ''),
        keyFeatures: (() => {
            const raw = projectData?.keyFeatures ?? item.keyFeatures ?? [];
            if (Array.isArray(raw)) return raw;
            if (typeof raw === 'string') {
                try {
                    const parsed = JSON.parse(raw);
                    return Array.isArray(parsed) ? parsed : [];
                } catch {
                    return [];
                }
            }
            return [];
        })(),
        duration: getField(projectData, ['duration'], item.duration || ''),
        image: resolvedImage,
        backgroundImage: resolvedBg,
        testimonialTitle,
        testimonialDescription,
        testimonialVideos,
        beforeAfterImages: extractImagePairs(projectData),
        feature: (() => {
            const f = (projectData as Record<string, unknown>)['feature'];
            return f === true || f === 'true' || f === 1 || f === '1' || item.feature === true;
        })(),
        _apiId: getField(projectData, ['_id', 'id'], item._apiId || item.id)
    };
};

