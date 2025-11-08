
import React, { useState, useCallback } from 'react';
import type { Artwork } from './types';
import { ARTWORKS } from './constants';
import { generateArtPreview } from './services/geminiService';
import { fileToBase64, addWatermark } from './utils/imageUtils';

import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import ArtworkSelector from './components/ArtworkSelector';
import ResultViewer from './components/ResultViewer';
import Footer from './components/Footer';

const App: React.FC = () => {
    const [userImage, setUserImage] = useState<File | null>(null);
    const [userImagePreview, setUserImagePreview] = useState<string | null>(null);
    const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleImageUpload = useCallback((file: File) => {
        setUserImage(file);
        setUserImagePreview(URL.createObjectURL(file));
        setGeneratedImage(null);
        setError(null);
    }, []);

    const handleArtworkSelect = useCallback((artwork: Artwork) => {
        setSelectedArtwork(artwork);
        setGeneratedImage(null);
        setError(null);
    }, []);

    const handleGenerate = async () => {
        if (!userImage || !selectedArtwork) {
            setError("Por favor, sube una imagen de tu espacio y selecciona una obra de arte.");
            return;
        }

        setIsLoading(true);
        setError(null);
        setGeneratedImage(null);

        try {
            const userImageBase64 = await fileToBase64(userImage);

            const generatedResult = await generateArtPreview(userImageBase64, selectedArtwork.imageUrl);

            const watermarkedImage = await addWatermark(generatedResult);

            setGeneratedImage(watermarkedImage);

        } catch (err) {
            console.error("Error generating preview:", err);
            setError("Hubo un error al generar la vista previa. Por favor, inténtalo de nuevo.");
        } finally {
            setIsLoading(false);
        }
    };

    const isButtonDisabled = !userImage || !selectedArtwork || isLoading;

    return (
        <div className="min-h-screen flex flex-col font-sans text-gray-800">
            <Header />
            <main className="flex-grow container mx-auto p-4 md:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Columna 1 */}
                    <div className="lg:col-span-5">
                        <ImageUploader onImageUpload={handleImageUpload} previewUrl={userImagePreview} />
                    </div>

                    {/* Columna 2 */}
                    <div className="lg:col-span-2 flex items-center justify-center">
                         <ArtworkSelector artworks={ARTWORKS} selectedArtwork={selectedArtwork} onArtworkSelect={handleArtworkSelect} />
                    </div>

                    {/* Columna 3 */}
                    <div className="lg:col-span-5">
                        <ResultViewer 
                            generatedImage={generatedImage}
                            isLoading={isLoading}
                            artwork={selectedArtwork}
                        />
                    </div>
                </div>

                <div className="mt-8 text-center">
                    {error && <p className="text-red-600 mb-4">{error}</p>}
                    <button
                        onClick={handleGenerate}
                        disabled={isButtonDisabled}
                        className={`px-12 py-4 text-lg font-bold text-white rounded-lg shadow-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-brand-navy/50
                            ${isButtonDisabled ? 'bg-gray-400 cursor-not-allowed' : 'bg-brand-navy hover:bg-opacity-90'}`}
                        aria-label="Generar Vista Previa con Inteligencia Artificial"
                    >
                        {isLoading ? 'Generando...' : 'Generar Vista Previa con IA'}
                    </button>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default App;