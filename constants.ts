
import type { Artwork } from './types';

// NOTE: The original URLs from matosgallery.com may be blocked by CORS policy.
// Using picsum.photos for demonstration purposes as it allows cross-origin requests.
export const ARTWORKS: Artwork[] = [
    {
        id: 1,
        title: "Paisaje Abstracto Azul",
        imageUrl: "https://picsum.photos/seed/paisaje/800/1000",
        thumbnailUrl: "https://picsum.photos/seed/paisaje/100/125"
    },
    {
        id: 2,
        title: "Retrato Moderno en Óleo",
        imageUrl: "https://picsum.photos/seed/retrato/800/1000",
        thumbnailUrl: "https://picsum.photos/seed/retrato/100/125"
    },
    {
        id: 3,
        title: "Escultura Minimalista",
        imageUrl: "https://picsum.photos/seed/escultura/800/1000",
        thumbnailUrl: "https://picsum.photos/seed/escultura/100/125"
    },
    {
        id: 4,
        title: "Naturaleza Vibrante",
        imageUrl: "https://picsum.photos/seed/naturaleza/800/1000",
        thumbnailUrl: "https://picsum.photos/seed/naturaleza/100/125"
    },
    {
        id: 5,
        title: "Abstracto Geométrico",
        imageUrl: "https://picsum.photos/seed/geometrico/800/1000",
        thumbnailUrl: "https://picsum.photos/seed/geometrico/100/125"
    }
];
