import { useState, useCallback } from 'react';
import { getProjectTypes, ProjectType } from '@/services/projectService';

export const useProjectTypes = () => {
    const [projectTypes, setProjectTypes] = useState<ProjectType[]>([]);

    const fetchProjectTypes = useCallback(async () => {
        try {
            const response = await getProjectTypes();
            if (response.success && response.data.types) {
                setProjectTypes(response.data.types);
            }
        } catch (error) {
            console.error('Error fetching project types:', error);
            throw error;
        }
    }, []);

    return {
        projectTypes,
        fetchProjectTypes
    };
};

