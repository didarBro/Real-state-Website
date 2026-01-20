import { useState, useCallback } from 'react';
import { getPartners } from '@/services/partnerService';
import { PartnerItem } from '../types';

interface Pagination {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

const getImageUrl = (imagePath: string): string => {
    if (!imagePath) {
        return '';
    }
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
        return imagePath;
    }
    // Use the API base URL (with /api suffix)
    const baseUrl = process.env.NEXT_PUBLIC_IMG_API_URL || 'http://localhost:5000/api';
    const cleanPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
    return `${baseUrl}${cleanPath}`;
};

export const usePartners = () => {
    const [partners, setPartners] = useState<PartnerItem[]>([]);
    const [isFetchingPartners, setIsFetchingPartners] = useState(false);
    const [pagination, setPagination] = useState<Pagination>({
        page: 1,
        limit: 12,
        total: 0,
        totalPages: 1
    });

    const normalizePartnerList = useCallback((payload: unknown): PartnerItem[] => {
        const partnersMaybe = (payload as { partners?: unknown })?.partners;
        const dataMaybe = (payload as { data?: unknown })?.data;
        const listCandidate = partnersMaybe ?? dataMaybe ?? payload;
        
        if (!Array.isArray(listCandidate)) return [];

        return (listCandidate as unknown[]).map((pItem) => {
            const p = pItem as Record<string, unknown>;
            const image = typeof p.image === 'string' ? p.image : '';

            return {
                id: typeof p.id === 'string' ? p.id : (typeof p._id === 'string' ? p._id : `${Date.now()}`),
                _apiId: typeof p.id === 'string' ? p.id : (typeof p._id === 'string' ? p._id : undefined),
                title: typeof p.title === 'string' ? p.title : '',
                image: image ? getImageUrl(image) : ''
            };
        });
    }, []);

    const fetchPartners = useCallback(async () => {
        setIsFetchingPartners(true);
        try {
            const response = await getPartners();

            if (response.success) {
                const normalizedPartners = normalizePartnerList(response);
                setPartners(normalizedPartners);
                setPagination({
                    page: 1,
                    limit: normalizedPartners.length || 12,
                    total: normalizedPartners.length,
                    totalPages: 1
                });
            }
        } catch (error) {
            console.error('Error fetching partners:', error);
            throw error;
        } finally {
            setIsFetchingPartners(false);
        }
    }, [normalizePartnerList]);

    return {
        partners,
        isFetchingPartners,
        pagination,
        fetchPartners,
        setPartners
    };
};

