'use client';

import React, { useState, useMemo } from 'react';

// --- Définitions de types ---
interface Counts {
    words: number;
    charsNoSpace: number;
    charsWithSpace: number;
    sentences: number;
}

// --- Fonctions de Calcul de Base ---

/**
 * Calcule les métriques de base (mots, caractères, phrases) à partir d'une chaîne de texte.
 * @param text La chaîne de texte à analyser.
 * @returns Un objet Counts contenant les statistiques.
 */
const calculateCounts = (text: string): Counts => {
    // Trim pour enlever les espaces inutiles au début/fin avant le calcul
    const trimmedText = text.trim();

    // 1. Compteur de Mots
    // Sépare par tout type d'espace (\s+) et filtre les chaînes vides.
    const words = trimmedText.split(/\s+/).filter(word => word.length > 0);
    const wordCount = words.length;

    // 2. Compteur de Caractères (avec espaces)
    const charWithSpaceCount = text.length; // Utilise le texte original (non trimmé) pour inclure les espaces de fin/début si l'utilisateur en laisse.

    // 3. Compteur de Lettres (sans espaces)
    // Supprime tous les caractères d'espacement (espace, tabulation, saut de ligne).
    const charNoSpaceCount = text.replace(/\s/g, '').length;

    // 4. Compteur de Phrases (Approximation basée sur la ponctuation)
    // Cherche les points (.|!|?) suivis d'un ou plusieurs espaces ou de la fin de la chaîne.
    const sentenceRegex = /([.!?]+)\s*(?=[A-Z]|$)/g;
    const sentences = trimmedText.match(sentenceRegex) || [];
    
    // Si le texte n'est pas vide mais qu'aucune ponctuation de fin n'est trouvée, on compte 1 phrase.
    let sentenceCount = sentences.length;
    if (trimmedText.length > 0 && sentenceCount === 0) {
        sentenceCount = 1;
    }

    return {
        words: wordCount,
        charsNoSpace: charNoSpaceCount,
        charsWithSpace: charWithSpaceCount,
        sentences: sentenceCount,
    };
};

// --- Composant d'affichage d'une seule métrique ---
const MetricBox: React.FC<{ label: string; count: number; colorClass: string }> = ({ label, count, colorClass }) => (
    <div className={`bg-${colorClass}-50 border border-${colorClass}-200 rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-all duration-300`}>
        <span className="text-sm text-gray-600 block font-medium uppercase tracking-wider">{label}</span>
        <span className={`text-4xl font-extrabold text-${colorClass}-700 block mt-1`}>
            {count}
        </span>
    </div>
);


// --- Composant Principal de l'Outil ---

const WordCountTool: React.FC = () => {
    const [text, setText] = useState('');
    
    // Calcule les résultats uniquement lorsque le texte change
    const counts = useMemo(() => calculateCounts(text), [text]);

    const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        setText(event.target.value);
    };

    return (
        <div className="word-counter-container w-full bg-white p-8 rounded-2xl shadow-2xl border border-gray-100">
            
            {/* Zone de Saisie */}
            <textarea
                id="text-input"
                placeholder="Collez ou tapez votre texte ici... L'analyse est instantanée."
                rows={12}
                value={text}
                onChange={handleInputChange}
                className="w-full p-6 border-4 border-blue-200 rounded-xl text-lg resize-y 
                           focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all shadow-inner 
                           font-mono tracking-wide"
                style={{ minHeight: '300px' }} // CSS inline pour garantir la hauteur minimale
            />

            {/* Affichage des Résultats */}
            <div className="results mt-8">
                <h3 className="text-2xl font-bold mb-6 text-gray-800 border-b-2 border-blue-100 pb-2">
                    Résultats de l'Analyse
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <MetricBox label="Mots" count={counts.words} colorClass="blue" />
                    <MetricBox label="Caractères (avec espaces)" count={counts.charsWithSpace} colorClass="purple" />
                    <MetricBox label="Lettres (sans espaces)" count={counts.charsNoSpace} colorClass="green" />
                    <MetricBox label="Phrases (approximatif)" count={counts.sentences} colorClass="pink" />
                </div>
            </div>
            
        </div>
    );
};

export default WordCountTool;