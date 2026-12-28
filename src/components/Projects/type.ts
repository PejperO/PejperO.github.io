export interface Project {
    title: string;
    disclamer?: string;
    subtitle?: string;
    link?: string;
    repo?: string; // set when link opens the app itself, so both get their own label
    img: string;
    overview: string[];
    features: {
        title: string;
        description?: string;
        link?: string;
    }[];
    extra?: {
        title: string;
        data: string[];
    }[];
}