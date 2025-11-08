
import React from 'react';

const Header: React.FC = () => (
    <header className="text-center p-8 bg-white shadow-md">
        <h1 className="text-4xl md:text-5xl font-bold text-brand-navy">Visualiza tu obra en casa</h1>
        <p className="mt-2 text-lg text-gray-600 max-w-3xl mx-auto">
            Sube una foto de tu espacio, selecciona una pieza de nuestra galería y ve el resultado mágico con IA.
        </p>
    </header>
);

export default Header;