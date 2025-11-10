"use client";

import React, { useState, useMemo } from 'react';

// --- Fonctions de Calcul de Base (JavaScript pur) ---

const calculatePercentageOf = (percentage: number, baseValue: number): number => {
    return (percentage / 100) * baseValue;
};

const calculateChangePercentage = (oldValue: number, newValue: number): number => {
    if (oldValue === 0) return 0;
    return ((newValue - oldValue) / oldValue) * 100;
};

// --- Composant Principal de l'Outil ---

const PercentageTool: React.FC = () => {
    const [tab, setTab] = useState<'of' | 'change'>('of'); 
    
    // État pour l'onglet "Calculer X % de Y"
    const [percentageOfX, setPercentageOfX] = useState(10);
    const [baseValueOfY, setBaseValueOfY] = useState(200);

    // État pour l'onglet "Variation en Pourcentage"
    const [oldValue, setOldValue] = useState(100);
    const [newValue, setNewValue] = useState(110);

    // Calcul du résultat pour l'onglet 'of' (X % de Y)
    const resultOf = useMemo(() => {
        const x = isNaN(percentageOfX) ? 0 : percentageOfX;
        const y = isNaN(baseValueOfY) ? 0 : baseValueOfY;
        return calculatePercentageOf(x, y).toFixed(2);
    }, [percentageOfX, baseValueOfY]);

    // Calcul du résultat pour l'onglet 'change' (Variation)
    const resultChange = useMemo(() => {
        const oldVal = isNaN(oldValue) ? 0 : oldValue;
        const newVal = isNaN(newValue) ? 0 : newValue;
        return calculateChangePercentage(oldVal, newVal).toFixed(2);
    }, [oldValue, newValue]);

    return (
        <div className="calculator-container bg-white p-6 rounded-xl shadow-2xl border border-gray-100 max-w-lg mx-auto">
            {/* Sélecteur d'Onglets */}
            <div className="tabs mb-6 flex space-x-2 border-b">
                <button 
                    onClick={() => setTab('of')} 
                    className={`px-4 py-2 font-semibold transition-colors rounded-t-lg ${tab === 'of' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    Calculer X % de Y
                </button>
                <button 
                    onClick={() => setTab('change')} 
                    className={`px-4 py-2 font-semibold transition-colors rounded-t-lg ${tab === 'change' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    Variation en %
                </button>
            </div>

            {/* Contenu de l'Onglet 'Calculer X % de Y' */}
            {tab === 'of' && (
                <div className="tool-section space-y-4">
                    <p className="text-lg text-gray-700">Quel est <span className="font-bold text-blue-600">{percentageOfX} %</span> de <span className="font-bold text-blue-600">{baseValueOfY}</span> ?</p>
                    <div className="flex items-center space-x-3">
                        <input
                            type="number"
                            value={percentageOfX}
                            onChange={(e) => setPercentageOfX(parseFloat(e.target.value))}
                            className="w-1/3 p-3 border border-gray-300 rounded-lg text-center focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                            placeholder="Pourcentage"
                        />
                        <span className="text-xl font-bold text-gray-800">% de</span>
                        <input
                            type="number"
                            value={baseValueOfY}
                            onChange={(e) => setBaseValueOfY(parseFloat(e.target.value))}
                            className="w-2/3 p-3 border border-gray-300 rounded-lg text-center focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                            placeholder="Valeur de base"
                        />
                    </div>
                    <div className="result-display mt-6 p-5 bg-green-100 text-green-800 font-extrabold text-3xl text-center rounded-lg border-2 border-green-300">
                        Résultat : {resultOf}
                    </div>
                </div>
            )}

            {/* Contenu de l'Onglet 'Variation en Pourcentage' */}
            {tab === 'change' && (
                <div className="tool-section space-y-4">
                    <p className="text-lg text-gray-700">Variation de <span className="font-bold text-blue-600">{oldValue}</span> à <span className="font-bold text-blue-600">{newValue}</span> :</p>
                    <div className="flex items-center space-x-3">
                         <input
                            type="number"
                            value={oldValue}
                            onChange={(e) => setOldValue(parseFloat(e.target.value))}
                            className="w-1/2 p-3 border border-gray-300 rounded-lg text-center focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                            placeholder="Ancienne Valeur"
                        />
                        <span className="text-xl font-bold text-gray-800">à</span>
                        <input
                            type="number"
                            value={newValue}
                            onChange={(e) => setNewValue(parseFloat(e.target.value))}
                            className="w-1/2 p-3 border border-gray-300 rounded-lg text-center focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                            placeholder="Nouvelle Valeur"
                        />
                    </div>
                    <div className="result-display mt-6 p-5 bg-blue-100 text-blue-800 font-extrabold text-3xl text-center rounded-lg border-2 border-blue-300">
                        Variation : {resultChange} %
                        <span className="block text-base font-normal mt-1">
                            {parseFloat(resultChange) > 0 ? 'Augmentation' : parseFloat(resultChange) < 0 ? 'Réduction' : 'Stable'}
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PercentageTool;