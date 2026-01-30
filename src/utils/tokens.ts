import tokens from '../../tokens.json';

// Helper types for navigation
export type TokenCategory = keyof typeof tokens['hashiri-works'];

// Flatten function to get specific values if needed, 
// though for this viewer, we often want to map over sections
export const getTokens = () => tokens['hashiri-works'];

export const resolveColor = (path: string) => {
    // Simple resolver for {colors.primitives...} references
    // This is a basic implementation; a robust one would recursively resolve
    if (!path.startsWith('{')) return path;

    const cleanPath = path.replace(/[{}]+/g, '');
    const parts = cleanPath.split('.');

    // Navigate the object
    let current: any = tokens['hashiri-works'];
    // Skip the first part if it's 'colors' maybe? 
    // The structure in tokens.json starts with "hashiri-works" then "colors", etc.
    // BUT the reference is likely generic, e.g. {colors.primitives.black}
    // So we need to match 'colors' to tokens['hashiri-works']['colors']

    for (const part of parts) {
        if (current && typeof current === 'object' && part in current) {
            current = current[part as keyof typeof current];
        } else {
            // Fallback or error
            return path;
        }
    }

    if (current && typeof current === 'object' && 'value' in current) {
        return current.value;
    }

    return path;
};

export const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
};
