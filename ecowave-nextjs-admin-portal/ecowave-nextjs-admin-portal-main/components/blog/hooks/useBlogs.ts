import { useState, useCallback } from 'react';
import { getData } from '@/services/userService';
import { BlogData } from '../types';

export const useBlogs = () => {
    const [blogs, setBlogs] = useState<BlogData[]>([]);
    const [isFetching, setIsFetching] = useState(false);

    const fetchBlogs = useCallback(async () => {
        setIsFetching(true);
        try {
            console.log('📥 Fetching blogs...');
            const response = await getData<{ success?: boolean; data?: { data: BlogData[] } } | BlogData[]>('/blog');
            console.log('📦 Blogs response:', response);
            
            if (response && typeof response === 'object' && 'success' in response && response.data && 'data' in response.data) {
                setBlogs(response.data.data);
            } else if (response && typeof response === 'object' && 'data' in response && Array.isArray(response.data)) {
                setBlogs(response.data);
            } else if (Array.isArray(response)) {
                setBlogs(response);
            } else {
                setBlogs([]);
            }
        } catch (error) {
            console.error('Error fetching blogs:', error);
            throw error;
        } finally {
            setIsFetching(false);
        }
    }, []);

    return {
        blogs,
        isFetching,
        fetchBlogs,
        setBlogs
    };
};

