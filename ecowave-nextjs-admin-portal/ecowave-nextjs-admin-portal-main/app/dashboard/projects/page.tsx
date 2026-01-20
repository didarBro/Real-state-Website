'use client';
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { BookOpen } from 'lucide-react';
import { getProjectById, createProject, updateProject } from '@/services/projectService';
import { deleteData } from '@/services/userService';
import { 
    NotificationContainer, 
    DeleteConfirmationModal, 
    LoadingState, 
    EmptyState, 
    PageHeader,
    Pagination
} from '@/components/ui';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { ProjectForm } from '@/components/projects/ProjectForm';
import { ProjectItem, ImagePair, ExistingPairUpdate, DeleteConfirmation } from '@/components/projects/types';
import { useProjects } from '@/components/projects/hooks/useProjects';
import { useProjectTypes } from '@/components/projects/hooks/useProjectTypes';
import { normalizeProjectData } from '@/components/projects/utils/normalizeProject';
import { buildProjectFormData } from '@/components/projects/utils/buildFormData';
import { Notification } from '@/components/ui/NotificationToast';



// --- Main Container ---
const ProjectCRUD: React.FC = () => {
    const { projects, isFetchingProjects, pagination, fetchProjects } = useProjects();
    const { projectTypes, fetchProjectTypes } = useProjectTypes();
    const [isAdding, setIsAdding] = useState(false);
    const [editingItem, setEditingItem] = useState<ProjectItem | null>(null);
    const [formData, setFormData] = useState<ProjectItem | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [deleteConfirmation, setDeleteConfirmation] = useState<DeleteConfirmation>({ show: false, project: null });
    const [deletedImagePairIds, setDeletedImagePairIds] = useState<Map<string, Set<string>>>(new Map());

    // Fetch project types and projects on component mount
    useEffect(() => {
        fetchProjectTypes().catch(() => addNotification('Failed to load project types', 'error'));
        fetchProjects(1).catch(() => addNotification('Failed to load projects', 'error'));
    }, [fetchProjectTypes, fetchProjects]);

    const handlePageChange = (page: number) => {
        fetchProjects(page).catch(() => addNotification('Failed to load projects', 'error'));
    };

    const addNotification = (message: string, type: 'success' | 'error') => {
        setNotifications(prev => [...prev, { id: Date.now(), message, type }]);
    };

    const removeNotification = useCallback((id: number) => setNotifications(prev => prev.filter(n => n.id !== id)), []);

    const handleAddType = () => {
        alert('Add Type functionality - This would open a modal to create a new type via API');
    };

    const startAdd = () => {
        setFormData({ 
            id: `${Date.now()}`, 
            title: '', 
            type: '',
            projectType: '',
            description: '', 
            location: '',
            year: '',
            area: '',
            client: '',
            projectOverview: '',
            keyFeatures: [],
            duration: '',
            image: '',
            backgroundImage: '',
            testimonialTitle: '',
            testimonialDescription: '',
            testimonialVideos: [],
            feature: false
        });
        setEditingItem(null);
        setIsAdding(true);
    };

    const startEdit = useCallback(async (item: ProjectItem) => {
        if (!item._apiId) {
            addNotification('Cannot edit project: Invalid ID', 'error');
            return;
        }

        setIsLoading(true);
        try {
            const response = await getProjectById(item._apiId);
            
            if (!response) {
                throw new Error('No response received from API');
            }
            
            const responseSuccess = (response as { success?: boolean }).success;
            if (responseSuccess === false) {
                const errorMessage = (response as { message?: string })?.message || 'Failed to fetch project data';
                throw new Error(errorMessage);
            }
            
            let rawPayload: unknown;
            if ((response as { data?: unknown }).data !== undefined) {
                rawPayload = (response as { data?: unknown }).data;
            } else if ((response as { project?: unknown }).project !== undefined) {
                rawPayload = (response as { project?: unknown }).project;
            } else {
                rawPayload = response;
            }
            
            if (!rawPayload || (typeof rawPayload === 'object' && Object.keys(rawPayload).length === 0)) {
                setFormData({ ...item });
                setEditingItem(item);
                setIsAdding(false);
                setIsLoading(false);
                return;
            }
            
            const editFormData = normalizeProjectData(rawPayload, item);
            setFormData(editFormData);
            setEditingItem(editFormData);
            setIsAdding(false);
        } catch (error) {
            console.error('Error fetching project for edit:', error);
            const errorMessage = error instanceof Error ? error.message : String(error);
            const errorResponse = (error as { response?: { status?: number } })?.response;
            const statusCode = errorResponse?.status;
            
            setFormData({ ...item });
            setEditingItem(item);
            setIsAdding(false);
            
            if (statusCode === 404) {
                addNotification('Project not found. Using cached data.', 'error');
            } else if (statusCode === 500) {
                addNotification('Server error. Using cached data.', 'error');
            } else if (errorMessage.includes('Network') || errorMessage.includes('ERR_NETWORK')) {
                addNotification('Network error. Using cached data.', 'error');
            } else {
                addNotification(`Error: ${errorMessage}. Using cached data.`, 'error');
            }
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleSave = useCallback(async (
        data: ProjectItem, 
        files: { hero_image: File | null; imagePairs: ImagePair[]; existingPairUpdates: ExistingPairUpdate[] }
    ) => {
        if (!data.title.trim() || !data.description.trim() || !data.type.trim()) {
            return addNotification('Please fill in all required fields (Title, Type, Description)', 'error');
        }

        if (!editingItem && !files.hero_image) {
            return addNotification('Hero image is required for new projects', 'error');
        }

        const completePairs = files.imagePairs.filter(pair => pair.beforeImage && pair.afterImage);
        
        if (!editingItem && completePairs.length === 0) {
            return addNotification('Please upload at least one complete before/after image pair', 'error');
        }
        
        if (editingItem) {
            for (let i = 0; i < files.existingPairUpdates.length; i++) {
                const update = files.existingPairUpdates[i];
                if (update.remove) continue;
                
                const hasBeforeFile = !!update.beforeFile;
                const hasAfterFile = !!update.afterFile;
                
                if (hasBeforeFile !== hasAfterFile) {
                    return addNotification(
                        `Existing Pair ${i + 1}: If you change one image, you must change both images in the pair`, 
                        'error'
                    );
                }
            }
            
            const hasExistingPairs = files.existingPairUpdates.some(p => !p.remove);
            if (!hasExistingPairs && completePairs.length === 0) {
                return addNotification('Project must have at least one before/after image pair', 'error');
            }
        }
        
        const incompletePairs = files.imagePairs.filter(pair => 
            (pair.beforeImage && !pair.afterImage) || (!pair.beforeImage && pair.afterImage)
        );
        if (incompletePairs.length > 0) {
            return addNotification('Each new image pair must have both before and after images', 'error');
        }
        
        setIsLoading(true);

        try {
            const payload = buildProjectFormData(data, files, editingItem);
            
            const removalIds = files.existingPairUpdates
                .filter(p => p.remove && p.id)
                .map(p => p.id as string);
            
            if (removalIds.length > 0 && editingItem?._apiId) {
                setDeletedImagePairIds(prev => {
                    const newMap = new Map(prev);
                    const existingSet = newMap.get(editingItem._apiId!) || new Set();
                    removalIds.forEach(id => existingSet.add(id));
                    newMap.set(editingItem._apiId!, existingSet);
                    return newMap;
                });
            }

            let response;
            if (editingItem && editingItem._apiId) {
                response = await updateProject(editingItem._apiId, payload);
            } else {
                response = await createProject(payload);
            }
        
            if (response.success) {
                setFormData(null);
                setEditingItem(null);
                setIsAdding(false);
                addNotification(`Project ${editingItem ? 'updated' : 'created'} successfully`, 'success');
                await fetchProjects(pagination.page);
            } else {
                addNotification(response.message || 'Failed to save project', 'error');
            }
        } catch (error) {
            console.error('Error saving project:', error);
            const apiError = error as { response?: { data?: { message?: string } }; message?: string };
            const errorMessage = apiError.response?.data?.message || apiError.message || 'Failed to save project';
            addNotification(errorMessage, 'error');
        } finally {
            setIsLoading(false);
        }
    }, [editingItem, fetchProjects, pagination.page]);

    const handleDelete = useCallback((id: string, apiId?: string) => {
        if (!apiId) {
            addNotification('Cannot delete project: Invalid ID', 'error');
            return;
        }

        const project = projects.find(p => p.id === id);
        if (!project) {
            addNotification('Project not found', 'error');
            return;
        }
        
        setDeleteConfirmation({ show: true, project });
    }, [projects]);

    const confirmDelete = useCallback(async () => {
        const project = deleteConfirmation.project;
        if (!project || !project._apiId) {
            setDeleteConfirmation({ show: false, project: null });
            return;
        }

        setDeleteConfirmation({ show: false, project: null });
        
        try {
            const response = await deleteData(`/portfolio/project/${project._apiId}`) as { success?: boolean; message?: string };
            
            if (response.success) {
                addNotification(`Successfully deleted "${project.title}"`, 'success');
                await fetchProjects(pagination.page);
            } else {
                addNotification(response.message || 'Failed to delete project', 'error');
            }
        } catch (error) {
            console.error('Error deleting project:', error);
            const apiError = error as { response?: { data?: { message?: string } }; message?: string };
            const errorMessage = apiError.response?.data?.message || apiError.message || 'Failed to delete project';
            addNotification(errorMessage, 'error');
        }
    }, [deleteConfirmation.project, fetchProjects, pagination.page]);

    const cancelDelete = useCallback(() => {
        setDeleteConfirmation({ show: false, project: null });
    }, []);

    const isEditing = isAdding || editingItem;
    const formView = useMemo(() => formData && 
        <ProjectForm 
            formData={formData} 
            isAdding={isAdding} 
            onFormChange={(e) => {
                const { name, value, type } = e.target;
                const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
                setFormData(prev => ({ ...prev!, [name]: val }));
            }} 
            onSave={handleSave} 
            onCancel={() => { 
                setFormData(null); 
                setEditingItem(null); 
                setIsAdding(false);
            }} 
            isLoading={isLoading} 
            projectTypes={projectTypes}
            onAddType={handleAddType}
        />, 
    [formData, isAdding, isLoading, handleSave, projectTypes]);

    return (
        <div className="p-6 md:p-10 bg-gray-50 min-h-screen font-sans">
            <NotificationContainer notifications={notifications} onClose={removeNotification} />
            
            <PageHeader 
                icon={BookOpen}
                title="Project Portfolio"
                buttonLabel="Add New Project"
                onButtonClick={startAdd}
                buttonDisabled={!!isEditing}
            />

            <DeleteConfirmationModal
                show={deleteConfirmation.show}
                title={`Delete "${deleteConfirmation.project?.title || "Project"}"?`}
                message="This will permanently delete this project and all its data. This action cannot be undone."
                onConfirm={confirmDelete}
                onCancel={cancelDelete}
            />
            
            <div className="max-w-7xl mx-auto">
                {isEditing ? formView : (
                    <>
                        {/* Projects Grid */}
                        {isFetchingProjects ? (
                            <LoadingState message="Loading projects..." />
                        ) : projects.length === 0 ? (
                            <EmptyState 
                                icon={BookOpen}
                                title="No projects found"
                                description="No projects found for this filter."
                            />
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {projects.map(p => <ProjectCard key={p.id} project={p} onEdit={startEdit} onDelete={handleDelete} />)}
                            </div>
                        )}

                        {/* Pagination */}
                        <Pagination
                            currentPage={pagination.page}
                            totalPages={pagination.totalPages}
                            onPageChange={handlePageChange}
                        />
                    </>
                )}
            </div>
        </div>
    );
};

export default ProjectCRUD;
