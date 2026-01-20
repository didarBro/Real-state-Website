export interface TeamMember {
    id?: string;
    employeeName: string;
    designation: string;
    shortDescription: string;
    facebook: string;
    linkedin: string;
    image: string;
}

export interface DeleteConfirmation {
    show: boolean;
    item: TeamMember | null;
}

export const createNewFormData = (): TeamMember => ({
    employeeName: '',
    designation: '',
    shortDescription: '',
    facebook: '',
    linkedin: '',
    image: '',
});

