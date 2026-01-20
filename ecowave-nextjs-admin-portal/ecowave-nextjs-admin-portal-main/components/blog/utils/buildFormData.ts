import { BlogData } from '../types';

export const buildBlogFormData = (formData: BlogData, editingItem: BlogData | null): FormData | Record<string, unknown> => {
    const hasNewImage = formData.hero_image instanceof File;

    if (hasNewImage && formData.hero_image instanceof File) {
        // Use FormData when uploading an image
        const formPayload = new FormData();
        formPayload.append('title', formData.title);
        formPayload.append('category', formData.category);
        formPayload.append('readingTime', formData.readingTime.toString());
        formPayload.append('authorName', formData.authorName);
        formPayload.append('introduction', JSON.stringify(formData.introduction));
        formPayload.append('descriptionSection', JSON.stringify(formData.descriptionSection));
        formPayload.append('publicationDate', formData.publicationDate);
        formPayload.append('tableOfContents', JSON.stringify(formData.tableOfContents));
        // Send as number: 1 for true, 0 for false (backend should accept this)
        formPayload.append('isPublished', formData.isPublished ? '1' : '0');
        formPayload.append('hero_image', formData.hero_image);
        
        console.group(`🚀 ${editingItem ? 'UPDATE' : 'CREATE'} Blog (with image)`);
        console.log('isPublished value:', formData.isPublished ? '1' : '0');
        for (const [key, value] of formPayload.entries()) {
            console.log(`${key}:`, value instanceof File ? `FILE: ${value.name}` : value);
        }
        console.groupEnd();
        
        return formPayload;
    } else {
        // Use JSON when no image - preserves boolean type
        const payload = {
            title: formData.title,
            category: formData.category,
            readingTime: formData.readingTime,
            authorName: formData.authorName,
            introduction: formData.introduction,
            descriptionSection: formData.descriptionSection,
            publicationDate: formData.publicationDate,
            tableOfContents: formData.tableOfContents,
            isPublished: formData.isPublished, // Boolean preserved
        };

        console.group(`🚀 ${editingItem ? 'UPDATE' : 'CREATE'} Blog (JSON only)`);
        console.log('Payload:', payload);
        console.groupEnd();
        
        return payload;
    }
};

