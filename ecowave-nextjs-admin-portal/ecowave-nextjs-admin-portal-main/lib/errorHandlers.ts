/**
 * Format API error messages for display
 */
export const formatErrorMessage = (error: any, defaultMessage: string = 'An error occurred'): string => {
    let errorMessage = defaultMessage;
    
    if (error?.response?.data?.message) {
        errorMessage = error.response.data.message
            .replace(/body\./gi, '')
            .replace(/body\.org/gi, 'Organization')
            .replace(/body\.title/gi, 'Title')
            .replace(/body\.date/gi, 'Date')
            .replace(/body\.link/gi, 'Link')
            .replace(/body\.year/gi, 'Year')
            .replace(/body\.desc/gi, 'Description')
            .replace(/body\.category/gi, 'Category')
            .replace(/body\.authorName/gi, 'Author Name')
            .replace('Validation error:', '')
            .replace('❌', '')
            .trim();
    } else if (error?.message) {
        errorMessage = error.message.replace('❌', '').trim();
    }
    
    return errorMessage;
};

/**
 * Validate URL format
 */
export const isValidUrl = (url: string): boolean => {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
};

