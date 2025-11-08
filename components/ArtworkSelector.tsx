
import React from 'react';
import type { Artwork } from '../types';

interface ArtworkSelectorProps {
    artworks: Artwork[];
    selectedArtwork: Artwork | null;
    onArtworkSelect: (artwork: Artwork) => void;
}

const ArtworkSelector: React.FC<ArtworkSelectorProps> = ({ artworks, selectedArtwork, onArtworkSelect }) => {
    return (
        <div className="flex flex-col items-center justify-center w-full h-full bg-white p-6 rounded-lg shadow-md border-2 border-dashed border-brand-gray">
            <h2 className="text-xl font-bold mb-4 text-center text-brand-navy">2. Elige una obra</h2>
            <div className="space-y-3 w-full">
                {artworks.map(artwork => (
                    <button
                        key={artwork.id}
                        onClick={() => onArtworkSelect(artwork)}
                        className={`w-full flex items-center p-2 rounded-md border-2 transition-all ${
                            selectedArtwork?.id === artwork.id ? 'border-brand-navy bg-blue-50 ring-2 ring-brand-navy' : 'border-transparent hover:bg-gray-100'
                        }`}
                    >
                        <img src={artwork.thumbnailUrl} alt={artwork.title} className="w-12 h-16 object-cover rounded-sm shadow-sm" />
                        <span className="ml-4 font-medium text-sm text-left">{artwork.title}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ArtworkSelector;