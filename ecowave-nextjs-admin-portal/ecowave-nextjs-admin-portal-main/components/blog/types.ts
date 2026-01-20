export interface Section {
    title: string;
    description: string;
}

export interface BlogData {
    id?: string;
    slug?: string;
    title: string;
    introduction: Section;
    descriptionSection: Section;
    publicationDate: string;
    category: string;
    readingTime: number;
    authorName: string;
    tableOfContents: string[];
    isPublished: boolean;
    hero_image: File | string | null;
}

export interface DeleteConfirmation {
    show: boolean;
    item: BlogData | null;
}

export interface BlogFormProps {
    formData: BlogData;
    isAdding: boolean;
    onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onSectionChange: (section: 'introduction' | 'descriptionSection', field: keyof Section, value: string) => void;
    onTocAction: (action: 'add' | 'remove', index?: number) => void;
    onImageChange: (file: File | null) => void;
    onPublishToggle: () => void;
    onSave: () => void;
    onCancel: () => void;
    isLoading: boolean;
    tocInput: string;
    setTocInput: (value: string) => void;
}

export const INITIAL_BLOG_STATE: BlogData = {
    title: '',
    introduction: { title: '', description: '' },
    descriptionSection: { title: '', description: '' },
    publicationDate: new Date().toISOString().split('T')[0],
    category: '',
    readingTime: 0,
    authorName: '',
    tableOfContents: [],
    isPublished: true,
    hero_image: null
};

