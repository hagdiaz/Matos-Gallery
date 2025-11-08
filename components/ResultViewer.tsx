
import React from 'react';
import { Spinner, ImageIcon, DownloadIcon } from './icons';
import type { Artwork } from '../types';

interface ResultViewerProps {
    generatedImage: string | null;
    isLoading: boolean;
    artwork: Artwork | null;
}

const ResultViewer: React.FC<ResultViewerProps> = ({ generatedImage, isLoading, artwork }) => {

    const handleDownload = () => {
        if (!generatedImage) return;
        const link = document.createElement('a');
        link.href = generatedImage;
        link.download = `matos-gallery-preview-${artwork?.title.replace(/\s+/g, '-').toLowerCase() || 'arte'}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="flex flex-col items-center justify-center w-full h-full bg-white p-6 rounded-lg shadow-md border-2 border-dashed border-brand-gray">
            <h2 className="text-xl font-bold mb-4 text-center text-brand-navy">3. Vista Previa Generada</h2>
            <div className="w-full h-80 flex items-center justify-center bg-brand-light-gray rounded-md relative overflow-hidden">
                {isLoading && (
                    <div className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center z-10">
                        <Spinner className="w-16 h-16" />
                        <p className="mt-4 text-gray-600 font-semibold">Generando con IA...</p>
                        <p className="text-sm text-gray-500">(Puede tardar unos segundos)</p>
                    </div>
                )}
                {generatedImage ? (
                    <img src={generatedImage} alt="Vista previa generada" className="max-w-full max-h-full object-contain" />
                ) : (
                    !isLoading && (
                        <div className="text-center text-gray-400">
                             <ImageIcon className="w-16 h-16 mx-auto mb-2" />
                             <p>Tu vista previa aparecerá aquí</p>
                        </div>
                    )
                )}
            </div>
             {generatedImage && !isLoading && (
                <div className="mt-4 flex space-x-4">
                    <button onClick={handleDownload} className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors">
                        <DownloadIcon className="w-5 h-5 mr-2" />
                        Descargar JPG
                    </button>
                    <a href="https://matosgallery.com/tienda" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-brand-navy text-white rounded-md hover:bg-opacity-90 transition-colors">
                        Comprar esta obra
                    </a>
                </div>
            )}
        </div>
    );
};

export default ResultViewer;