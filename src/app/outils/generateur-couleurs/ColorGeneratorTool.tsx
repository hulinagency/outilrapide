'use client';

import React, { useState, useCallback } from 'react';

// --- DEFINITIONS DES TYPES ET CONVERSIONS ---

interface ColorCode {
    hex: string;
    rgb: string;
    hsl: string;
}

// Fonction utilitaire pour convertir RGB en HSL
const rgbToHsl = (r: number, g: number, b: number): string => {
    r /= 255; g /= 255; b /= 255;
    let max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;

    if (max === min) {
        h = s = 0; 
    } else {
        let d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
            default: h = 0; 
        }
        h /= 6;
    }

    return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}

/**
 * Génère un code couleur Hexadécimal aléatoire et le convertit en RGB/HSL.
 */
const generateRandomColor = (): ColorCode => {
    const hex = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');

    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);

    const rgb = `rgb(${r}, ${g}, ${b})`;
    const hsl = rgbToHsl(r, g, b);

    return { hex, rgb, hsl };
};


// --- COMPOSANT COPIER L'ICÔNE ---
const CopyIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-70 group-hover:opacity-100 group-hover:text-yellow-400">
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
    </svg>
);

// --- COMPOSANT COLOR CARD (Affichage d'une couleur) ---

interface ColorCardProps {
    color: ColorCode;
}

const ColorCard: React.FC<ColorCardProps> = ({ color }) => {
    
    const [r, g, b] = color.rgb.match(/\d+/g)?.map(Number) || [0, 0, 0];
    const luma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    const textColor = luma > 0.6 ? 'text-gray-900' : 'text-white';
    
    // Utiliser document.execCommand pour une meilleure compatibilité dans l'environnement Canvas
    const handleCopy = (text: string) => {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);

        alert(`Code ${text} copié !`); // À remplacer par une notification Toast
    };

    return (
        <div 
            className="color-card rounded-xl p-0 shadow-2xl flex flex-col justify-end overflow-hidden cursor-pointer"
            style={{ backgroundColor: color.hex, minHeight: '300px' }} // Augmenter la hauteur pour l'esthétique
        >
            {/* L'espace pour la couleur elle-même */}
            <div className="flex-grow p-4">
                {/* Laissez cet espace vide pour maximiser la visibilité de la couleur */}
            </div>

            {/* CONTENEUR DE CODES ET BOUTONS DE COPIE AMÉLIORÉS */}
            <div className={`codes-display p-4 bg-black bg-opacity-30 backdrop-blur-sm ${textColor}`}>
                
                {/* LIGNE 1: HEX (Le plus important) */}
                <div className="flex justify-between items-center mb-3">
                    <span className="font-extrabold text-2xl">{color.hex}</span>
                    <button onClick={() => handleCopy(color.hex)} className="group p-2 rounded-full hover:bg-white hover:bg-opacity-20 transition-colors" title="Copier le code Hex">
                        <CopyIcon />
                    </button>
                </div>
                
                <hr className="border-t border-white border-opacity-30 mb-2"/>
                
                {/* LIGNE 2: RGB */}
                <div className="flex justify-between items-center text-sm mb-1">
                    <span className="font-mono">{color.rgb}</span>
                    <button onClick={() => handleCopy(color.rgb)} className="group p-1 rounded-full hover:bg-white hover:bg-opacity-20 transition-colors" title="Copier le code RGB">
                        <CopyIcon />
                    </button>
                </div>
                
                {/* LIGNE 3: HSL */}
                <div className="flex justify-between items-center text-sm">
                    <span className="font-mono">{color.hsl}</span>
                    <button onClick={() => handleCopy(color.hsl)} className="group p-1 rounded-full hover:bg-white hover:bg-opacity-20 transition-colors" title="Copier le code HSL">
                        <CopyIcon />
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- COMPOSANT PRINCIPAL (Non modifié, à part le style du bouton) ---

const ColorGeneratorTool: React.FC = () => {
    const INITIAL_COLORS_COUNT = 5;
    const [colors, setColors] = useState<ColorCode[]>(() => 
        Array.from({ length: INITIAL_COLORS_COUNT }, generateRandomColor)
    );

    const generateNewPalette = useCallback(() => {
        setColors(Array.from({ length: colors.length }, generateRandomColor));
    }, [colors.length]); 

    const addColor = () => {
        if (colors.length < 10) { // Limite pour éviter les palettes trop grandes
            setColors(prevColors => [...prevColors, generateRandomColor()]);
        } else {
            alert("Limite de 10 couleurs atteinte pour une palette optimale !");
        }
    };

    const removeColor = () => {
        if (colors.length > 1) {
            setColors(prevColors => prevColors.slice(0, -1));
        }
    };


    return (
        <div className="generator-container w-full bg-white p-8 rounded-2xl shadow-2xl border border-gray-100">
            
            {/* CONTRÔLES (Style de bouton amélioré) */}
            <div className="flex flex-wrap justify-center gap-4 mb-10 p-4 bg-blue-50 rounded-xl">
                
                <button
                    onClick={generateNewPalette}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-xl transition-all duration-200 transform hover:scale-[1.02] flex-grow md:flex-grow-0"
                >
                    Générer une Nouvelle Palette ({colors.length})
                </button>
                
                <button
                    onClick={addColor}
                    className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-colors"
                    title="Ajouter une couleur à la palette"
                >
                    + Ajouter
                </button>
                
                <button
                    onClick={removeColor}
                    disabled={colors.length <= 1}
                    className={`bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-colors 
                                ${colors.length <= 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                    title="Retirer la dernière couleur"
                >
                    - Retirer
                </button>
            </div>

            {/* AFFICHAGE DE LA PALETTE */}
            <div className="palette-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {colors.map((color, index) => (
                    <ColorCard key={index} color={color} />
                ))}
            </div>
        </div>
    );
};

export default ColorGeneratorTool;