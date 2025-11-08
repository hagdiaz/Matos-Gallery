
import React, { useRef } from 'react';
import { UploadIcon } from './icons';

interface ImageUploaderProps {
    onImageUpload: (file: File) => void;
    previewUrl: string | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, previewUrl }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            onImageUpload(file);
        }
    };

    const handleAreaClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="flex flex-col items-center justify-center w-full h-full bg-white p-6 rounded-lg shadow-md border-2 border-dashed border-brand-gray">
            <h2 className="text-xl font-bold mb-4 text-center text-brand-navy">1. Sube una foto de tu espacio</h2>
            <div 
                className="w-full h-80 flex items-center justify-center cursor-pointer group"
                onClick={handleAreaClick}
                role="button"
                aria-label="Subir imagen de tu espacio"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleAreaClick()}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/jpeg, image/png"
                />
                {previewUrl ? (
                    <img src={previewUrl} alt="Vista previa del espacio" className="max-w-full max-h-full object-contain rounded-md shadow-inner" />
                ) : (
                    <div className="text-center text-gray-500 group-hover:text-brand-navy transition-colors">
                        <UploadIcon className="w-16 h-16 mx-auto mb-2" />
                        <p className="font-semibold">Arrastra tu foto aquí o haz clic para subir</p>
                        <p className="text-sm">(JPG/PNG, max 5MB)</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ImageUploader;