import { PartnerItem } from '../types';

export const buildPartnerFormData = (
    data: PartnerItem,
    imageFile: File | null,
    editingItem: PartnerItem | null
): FormData => {
    const payload = new FormData();
    
    // Append title
    payload.append('title', data.title || '');

    // Append image only if a new file is selected
    if (imageFile) {
        payload.append('image', imageFile);
    }

    return payload;
};

