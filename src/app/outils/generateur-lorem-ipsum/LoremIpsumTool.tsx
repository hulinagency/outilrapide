'use client';

import React, { useState, useMemo } from 'react';

// Le texte de base Lorem Ipsum (un long paragraphe)
const LOREM_IPSUM_BASE = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`;

// Texte complet (plusieurs paragraphes) pour la variation
const LOREM_IPSUM_FULL = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

Fusce ac ligula id justo tempus sodales. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Nullam nec eros velit. Sed quis leo velit. Donec eleifend, ipsum non elementum ultricies, ex velit fermentum ante, in consequat mi felis non magna. Quisque eget elit non mi auctor iaculis. Phasellus bibendum, tortor eget efficitur cursus, ipsum mi interdum ligula, id rutrum nulla turpis non libero.

Aliquam erat volutpat. Nam euismod est vel nulla facilisis, non posuere ex bibendum. Proin interdum justo eget justo interdum, id vestibulum velit pulvinar. Mauris sed nisi at lacus hendrerit iaculis. Vivamus at nibh at elit lobortis feugiat vel eu orci. Aenean lacinia dolor vel magna malesuada, sed finibus felis tristique.

Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum ac diam vitae arcu consectetur volutpat. In hac habitasse platea dictumst. Sed aliquet risus eu sapien congue, in tristique leo vestibulum.`;


// --- Fonctions de Génération ---

/**
 * Génère le texte Lorem Ipsum basé sur l'unité et la quantité.
 * @param unit 'paragraph', 'sentence', ou 'word'
 * @param count Le nombre d'unités à générer
 * @returns La chaîne de texte générée.
 */
const generateLoremIpsum = (unit: 'paragraph' | 'sentence' | 'word', count: number): string => {
    if (count <= 0) return 'Veuillez entrer une quantité supérieure à zéro.';
    
    // Simplification : nous générons le texte en multipliant/coupant le texte complet
    const fullTextWords = LOREM_IPSUM_FULL.split(/\s+/);
    const fullTextSentences = LOREM_IPSUM_FULL.match(/[^.!?]+[.!?]+/g) || [LOREM_IPSUM_BASE + '.'];
    const fullTextParagraphs = LOREM_IPSUM_FULL.split(/\n\s*\n/);
    
    let generatedText = '';

    switch (unit) {
        case 'paragraph':
            for (let i = 0; i < count; i++) {
                generatedText += fullTextParagraphs[i % fullTextParagraphs.length] + '\n\n';
            }
            break;
        case 'sentence':
            for (let i = 0; i < count; i++) {
                generatedText += fullTextSentences[i % fullTextSentences.length] + ' ';
            }
            break;
        case 'word':
            for (let i = 0; i < count; i++) {
                generatedText += fullTextWords[i % fullTextWords.length] + ' ';
            }
            break;
    }

    return generatedText.trim();
};


// --- Composant Principal de l'Outil ---

const LoremIpsumTool: React.FC = () => {
    // État pour les options de génération
    const [count, setCount] = useState(5);
    const [unit, setUnit] = useState<'paragraph' | 'sentence' | 'word'>('paragraph');
    const [output, setOutput] = useState('');

    // Utiliser useMemo pour générer le texte uniquement lorsque les options changent
    useMemo(() => {
        setOutput(generateLoremIpsum(unit, count));
    }, [unit, count]);
    
    // Fonction pour gérer la copie
    const handleCopy = () => {
        if (typeof document !== 'undefined') {
            const textarea = document.getElementById('lorem-ipsum-output') as HTMLTextAreaElement | null;
            if (textarea) {
                textarea.select();
                document.execCommand('copy');
                alert('Texte copié dans le presse-papiers !'); 
                // NOTE: En production, remplacez alert() par un toast ou un message d'état intégré à l'UI.
            }
        }
    };
    
    const handleGenerate = () => {
        // Force la regénération si l'utilisateur clique sur le bouton sans changer les options
        setOutput(generateLoremIpsum(unit, count));
    }

    return (
        <div className="generator-container bg-white p-8 rounded-2xl shadow-2xl border border-gray-100">
            <h3 className="text-2xl font-bold mb-6 text-gray-800">
                Options de Génération
            </h3>

            {/* OPTIONS DE L'OUTIL */}
            <div className="options-panel grid md:grid-cols-3 gap-4 items-end mb-8 bg-gray-50 p-4 rounded-xl border border-gray-200">
                
                {/* 1. Quantité */}
                <div>
                    <label htmlFor="count-input" className="block text-sm font-medium text-gray-700 mb-2">
                        Quantité : (Min 1, Max 1000)
                    </label>
                    <input
                        id="count-input"
                        type="number"
                        value={count}
                        onChange={(e) => setCount(Math.min(1000, Math.max(1, parseInt(e.target.value) || 1)))}
                        min="1"
                        max="1000"
                        className="w-full p-3 border border-gray-300 rounded-lg text-center focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                        placeholder="Nombre"
                    />
                </div>

                {/* 2. Unité */}
                <div>
                    <label htmlFor="unit-select" className="block text-sm font-medium text-gray-700 mb-2">
                        Générer par :
                    </label>
                    <select
                        id="unit-select"
                        value={unit}
                        onChange={(e) => setUnit(e.target.value as 'paragraph' | 'sentence' | 'word')}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 bg-white appearance-none"
                    >
                        <option value="paragraph">Paragraphes</option>
                        <option value="sentence">Phrases</option>
                        <option value="word">Mots</option>
                    </select>
                </div>

                {/* 3. Bouton Générer (pour forcer) */}
                <div className="md:col-span-1">
                    <button 
                        onClick={handleGenerate}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg 
                                   shadow-lg transition-transform duration-200 transform hover:scale-[1.02]"
                    >
                        Générer le Texte
                    </button>
                </div>
            </div>

            {/* ZONE DE RÉSULTAT */}
            <div className="result-area mt-8">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-2xl font-bold text-gray-800">Votre Texte Généré</h3>
                    <button
                        onClick={handleCopy}
                        className="flex items-center bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200 text-sm"
                    >
                        {/* Icone de copie (Lucide-react est idéal pour Next.js) */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                            <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
                            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
                        </svg>
                        Copier le Texte
                    </button>
                </div>
                
                <textarea
                    id="lorem-ipsum-output"
                    value={output}
                    readOnly
                    rows={15}
                    className="w-full p-6 border-4 border-green-200 rounded-xl text-lg resize-y 
                               bg-gray-50 focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all 
                               font-serif leading-relaxed"
                />
            </div>
        </div>
    );
};

export default LoremIpsumTool;