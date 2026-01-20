import { useState, useCallback } from 'react';
import { getProjects } from '@/services/projectService';
import { ProjectItem } from '../types';
import { getImageUrl } from '../utils';

interface Pagination {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

export const useProjects = () => {
    const [projects, setProjects] = useState<ProjectItem[]>([]);
    const [isFetchingProjects, setIsFetchingProjects] = useState(false);
    const [pagination, setPagination] = useState<Pagination>({
        page: 1,
        limit: 12,
        total: 0,
        totalPages: 1
    });

    const normalizeProjectList = useCallback((payload: unknown): ProjectItem[] => {
        const projectsMaybe = (payload as { projects?: unknown })?.projects;
        const dataMaybe = (payload as { data?: unknown })?.data;
        const listCandidate = projectsMaybe ?? dataMaybe ?? payload;
        if (!Array.isArray(listCandidate)) return [];

        const normalizeImagePath = (path?: unknown) => {
            if (!path) return '';
            if (typeof path === 'string') return getImageUrl(path);
            if (typeof path === 'object' && (path as { url?: string }).url && typeof (path as { url?: string }).url === 'string') {
                return getImageUrl((path as { url?: string }).url as string);
            }
            return '';
        };

        return (listCandidate as unknown[]).map((pItem) => {
            const p = pItem as Record<string, unknown>;
            const hero = typeof p.hero_image === 'string'
                ? p.hero_image
                : typeof p.image === 'string'
                    ? p.image
                    : '';
            const testimonial = (p.testimonial as Record<string, unknown>) || {};
            
            // Parse keyFeatures - handle both JSON string and array formats
            let keyFeatures: any[] = [];
            if (Array.isArray(p.keyFeatures)) {
                keyFeatures = p.keyFeatures;
            } else if (typeof p.keyFeatures === 'string') {
                try {
                    const parsed = JSON.parse(p.keyFeatures);
                    keyFeatures = Array.isArray(parsed) ? parsed : [];
                } catch {
                    // If not valid JSON, treat as empty array
                    keyFeatures = [];
                }
            }
            
            // Parse testimonial videos
            let testimonialVideos: { videoUrl: string; thumbnail_url: string }[] = [];
            if (Array.isArray(testimonial.videos)) {
                testimonialVideos = testimonial.videos.map((v: Record<string, unknown>) => ({
                    videoUrl: (typeof v.videoUrl === 'string' ? v.videoUrl : '') || '',
                    thumbnail_url: (typeof v.thumbnail_url === 'string' ? v.thumbnail_url : '') || ''
                }));
            }

            const rawImages = Array.isArray(p.images) ? p.images : [];
            const images = rawImages.map((imgItem) => {
                const img = imgItem as Record<string, unknown>;
                const beforeImage = (img.beforeImage as Record<string, unknown>) || {};
                const afterImage = (img.afterImage as Record<string, unknown>) || {};

                const beforePath = typeof beforeImage.url === 'string'
                    ? beforeImage.url
                    : typeof img.beforeImage === 'string'
                        ? (img.beforeImage as string)
                        : '';

                const afterPath = typeof afterImage.url === 'string'
                    ? afterImage.url
                    : typeof img.afterImage === 'string'
                        ? (img.afterImage as string)
                        : '';

                return {
                    id: typeof img.id === 'string' ? img.id : undefined,
                    beforeId: typeof beforeImage.id === 'string' ? beforeImage.id : undefined,
                    afterId: typeof afterImage.id === 'string' ? afterImage.id : undefined,
                    beforeImage: beforePath ? normalizeImagePath(beforePath) : '',
                    afterImage: afterPath ? normalizeImagePath(afterPath) : ''
                };
            });

            return {
                id: typeof p.id === 'string' ? p.id : (typeof p._id === 'string' ? p._id : `${Date.now()}`),
                _apiId: typeof p.id === 'string' ? p.id : (typeof p._id === 'string' ? p._id : undefined),
                title: typeof p.title === 'string' ? p.title : '',
                type: typeof p.type === 'string' ? p.type : '',
                projectType: typeof p.projectType === 'string' ? p.projectType : (typeof p.project_type === 'string' ? p.project_type : ''),
                description: typeof p.description === 'string' ? p.description : '',
                location: typeof p.location === 'string' ? p.location : '',
                duration: typeof p.duration === 'string' ? p.duration : '',
                year: typeof p.year === 'string' ? p.year : (typeof p.project_year === 'string' ? p.project_year : ''),
                area: typeof p.area === 'string' ? p.area : '',
                client: typeof p.client === 'string' ? p.client : '',
                projectOverview: typeof p.projectOverview === 'string'
                    ? p.projectOverview
                    : (typeof p.project_overview === 'string'
                        ? p.project_overview
                        : (typeof p.overview === 'string' ? p.overview : '')),
                keyFeatures,
                feature: p['feature'] === true || p['feature'] === 'true' || p['feature'] === 1 || p['feature'] === '1',
                image: hero,
                
                backgroundImage: hero ? normalizeImagePath(hero) : '',
                testimonialTitle: typeof testimonial.title === 'string' ? testimonial.title : '',
                testimonialDescription: typeof testimonial.description === 'string' ? testimonial.description : '',
                testimonialVideos,
                beforeAfterImages: images
            };
        });
    }, []);

    const fetchProjects = useCallback(async (page: number = 1) => {
        setIsFetchingProjects(true);
        try {
            const response = await getProjects('All', page);

            if (response.success) {
                const normalizedProjects = normalizeProjectList(response.data);
                setProjects(normalizedProjects);
                const total = Array.isArray(response.data) ? response.data.length : response.data?.total || normalizedProjects.length;
                setPagination({
                    page,
                    limit: normalizedProjects.length || 12,
                    total,
                    totalPages: 1
                });
            }
        } catch (error) {
            console.error('Error fetching projects:', error);
            throw error;
        } finally {
            setIsFetchingProjects(false);
        }
    }, [normalizeProjectList]);

    return {
        projects,
        isFetchingProjects,
        pagination,
        fetchProjects,
        setProjects
    };
};

