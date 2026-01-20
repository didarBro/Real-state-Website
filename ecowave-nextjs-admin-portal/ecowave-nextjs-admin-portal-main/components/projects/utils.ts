// Helper function to get full image URL
export const getImageUrl = (imagePath: string): string => {
    if (!imagePath) {
        return 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800';
    }
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
        return imagePath;
    }
    // Use the API server URL (without /api suffix)
    const baseUrl = process.env.NEXT_PUBLIC_IMG_API_URL || 'http://localhost:5000/api';
    // Ensure image path starts with /
    const cleanPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
    return `${baseUrl}${cleanPath}`;
};

