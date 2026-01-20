export interface ServiceHero {
    title: string;
    description: string;
    image: string;
}

export interface ServicePhilosophy {
    sectionLabel: string;
    title: string;
    description: string;
}

export interface ServiceStats {
    interiorProjects: { count: number; suffix: string; label: string };
    designAwards: { count: number; suffix: string; label: string };
    clientSatisfaction: { percentage: number; suffix: string; label: string };
}

export interface ServiceProject {
    id?: string;
    title: string;
    description: string;
    image: string;
    slug?: string;
}

export interface DesignPattern {
    images: string[];
    clientCount: number;
    patterns: Array<{ title: string; description: string; duration: string }>;
}

export interface Service {
    _id?: string;
    slug?: string;
    hero: ServiceHero;
    serviceSlugs: string[];
    philosophy: ServicePhilosophy;
    projects: ServiceProject[];
    stats: ServiceStats;
    designPattern: DesignPattern;
    feature: boolean;
}

export interface ServiceFormData {
    hero: ServiceHero;
    serviceSlugs: string[];
    philosophy: ServicePhilosophy;
    projects: ServiceProject[];
    stats: ServiceStats;
    designPattern: DesignPattern;
    feature: boolean;
}

export interface DeleteConfirmation {
    show: boolean;
    service: Service | null;
}

export const AVAILABLE_SERVICES = [
    { label: "Residential Design", value: "residential-design" },
    { label: "Commercial Design", value: "commercial-design" },
    { label: "Hospitality Design", value: "hospitality-design" },
    { label: "Office Interior", value: "office-interior" },
    { label: "Landscape Design", value: "landscape-design" },
] as const;

export const INITIAL_FORM_STATE: ServiceFormData = {
    hero: {
        title: "",
        description: "",
        image: "",
    },
    serviceSlugs: [],
    philosophy: {
        sectionLabel: "",
        title: "",
        description: "",
    },
    projects: [],
    stats: {
        interiorProjects: { count: 0, suffix: "+", label: "Interior Projects" },
        designAwards: { count: 0, suffix: "+", label: "Design Awards" },
        clientSatisfaction: {
            percentage: 0,
            suffix: "%",
            label: "Client Satisfaction",
        },
    },
    designPattern: {
        images: [],
        clientCount: 0,
        patterns: [],
    },
    feature: false,
};

export interface ServiceFormProps {
    formData: ServiceFormData | Service;
    onHeroChange: (field: string, value: string) => void;
    onPhilosophyChange: (field: string, value: string) => void;
    imageFile: File | null;
    onImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onProjectChange: (index: number, field: string, value: string) => void;
    onProjectImageChange: (index: number, e: React.ChangeEvent<HTMLInputElement>) => void;
    addProject: () => void;
    removeProject: (index: number) => void;
    onDesignPatternChange: (field: string, value: unknown) => void;
    onDesignPatternImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    addPattern: () => void;
    removePattern: (idx: number) => void;
    onPatternFieldChange: (idx: number, field: string, value: string) => void;
    toggleServiceSlug: (slug: string) => void;
    onNestedChange: (category: string, field: string, value: string | number) => void;
    onFeaturedChange: (value: boolean) => void;
    projectImages: (File | null)[];
    designPatternImages: File[];
    onDesignPatternImageRemove: (index: number) => void;
    onDesignPatternExistingImageRemove?: (imageToRemove: string) => void;
    touchedFields?: Set<string>;
    setTouchedFields?: (fields: Set<string> | ((prev: Set<string>) => Set<string>)) => void;
    hasAttemptedSubmit?: boolean;
}

