export interface KeyFeature {
    title: string;
    bulletPoints: string[];
}

export interface ProjectItem {
    id: string;
    title: string;
    type: string; // Type name
    projectType: string;
    description: string;
    location: string;
    duration: string;
    image?: string;
    year?: string;
    area?: string;
    client?: string;
    projectOverview?: string;
    keyFeatures?: KeyFeature[];
    backgroundImage?: string;
    testimonialTitle?: string;
    testimonialDescription?: string;
    testimonialVideos?: { videoUrl: string; thumbnail_url: string }[];
    beforeAfterImages?: { id?: string; beforeId?: string; afterId?: string; beforeImage?: string; afterImage?: string }[];
    _apiId?: string; // Store the original API ID for updates/deletes
    feature?: boolean;
}

export interface ImagePair {
    beforeImage: File | null;
    afterImage: File | null;
}

export interface ExistingPairUpdate {
    id?: string;
    beforeFile?: File | null;
    afterFile?: File | null;
    beforePreview?: string | null;
    afterPreview?: string | null;
    remove?: boolean;
}

export interface DeleteConfirmation {
    show: boolean;
    project: ProjectItem | null;
}

export interface ProjectFormProps {
    formData: ProjectItem;
    isAdding: boolean;
    onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
    onSave: (data: ProjectItem, files: { hero_image: File | null; imagePairs: ImagePair[]; existingPairUpdates: ExistingPairUpdate[] }) => void;
    onCancel: () => void;
    isLoading: boolean;
    projectTypes: Array<{ id: string; name: string }>;
    onAddType: () => void;
}

