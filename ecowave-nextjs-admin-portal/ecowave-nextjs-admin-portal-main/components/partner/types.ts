export interface PartnerItem {
    id: string;
    title: string;
    image?: string;
    _apiId?: string; // Store the original API ID for updates/deletes
}

export interface DeleteConfirmation {
    show: boolean;
    partner: PartnerItem | null;
}

export interface PartnerFormProps {
    formData: PartnerItem;
    isAdding: boolean;
    onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onSave: (data: PartnerItem, imageFile: File | null) => void;
    onCancel: () => void;
    isLoading: boolean;
}

