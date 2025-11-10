'use client';

import React, { useState, useMemo } from 'react';

// --- DEFINITIONS DES UNITES ET DES FACTEURS DE CONVERSION ---

interface ConversionUnit {
    name: string;
    symbol: string; 
    factor?: number; 
    convert?: (value: number, fromUnit: string, toUnit: string) => number; 
}

interface UnitCategory {
    id: string;
    name: string;
    baseUnit: string; 
    units: ConversionUnit[];
}

// Fonction de conversion pour la température (non-linéaire)
const temperatureConverter = (value: number, fromUnit: string, toUnit: string): number => {
    let celsiusValue = 0;
    if (fromUnit === 'Fahrenheit') {
        celsiusValue = (value - 32) * 5 / 9;
    } else if (fromUnit === 'Kelvin') {
        celsiusValue = value - 273.15;
    } else { // Celsius
        celsiusValue = value;
    }

    if (toUnit === 'Fahrenheit') {
        return (celsiusValue * 9 / 5) + 32;
    } else if (toUnit === 'Kelvin') {
        return celsiusValue + 273.15;
    } else { // Celsius
        return celsiusValue;
    }
};

const ALL_CATEGORIES: UnitCategory[] = [
    {
        id: 'length',
        name: 'Longueur',
        baseUnit: 'Mètre',
        units: [
            { name: 'Mètre', symbol: 'm', factor: 1 },
            { name: 'Kilomètre', symbol: 'km', factor: 1000 },
            { name: 'Centimètre', symbol: 'cm', factor: 0.01 }, 
            { name: 'Millimètre', symbol: 'mm', factor: 0.001 },
            { name: 'Pied', symbol: 'ft', factor: 0.3048 },
            { name: 'Mile', symbol: 'mi', factor: 1609.34 },
            { name: 'Pouce', symbol: 'in', factor: 0.0254 },
        ],
    },
    {
        id: 'weight',
        name: 'Poids / Masse',
        baseUnit: 'Kilogramme',
        units: [
            { name: 'Kilogramme', symbol: 'kg', factor: 1 },
            { name: 'Gramme', symbol: 'g', factor: 0.001 },
            { name: 'Livre', symbol: 'lb', factor: 0.453592 },
            { name: 'Once', symbol: 'oz', factor: 0.0283495 },
            { name: 'Tonne', symbol: 't', factor: 1000 },
        ],
    },
    {
        id: 'temperature',
        name: 'Température',
        baseUnit: 'Celsius',
        units: [
            { name: 'Celsius', symbol: '°C', convert: temperatureConverter },
            { name: 'Fahrenheit', symbol: '°F', convert: temperatureConverter },
            { name: 'Kelvin', symbol: 'K', convert: temperatureConverter },
        ],
    },
];

// --- Composant Principal de l'Outil ---

const UnitConverterTool: React.FC = () => {
    
    const [category, setCategory] = useState<string>(ALL_CATEGORIES[0].id);
    const [inputValue, setInputValue] = useState<number | ''>(1);
    const [fromUnit, setFromUnit] = useState<string>(ALL_CATEGORIES[0].units[0].name);
    const [toUnit, setToUnit] = useState<string>(ALL_CATEGORIES[0].units[1].name);

    // 1. Récupérer la catégorie active
    const currentCategory = useMemo(() => {
        return ALL_CATEGORIES.find(c => c.id === category) || ALL_CATEGORIES[0];
    }, [category]);
    
    // 2. Récupérer l'objet de l'unité source (FROM)
    const unitFromObj = useMemo(() => {
        return currentCategory.units.find(u => u.name === fromUnit);
    }, [currentCategory, fromUnit]);

    // 3. Récupérer l'objet de l'unité destination (TO) -> MAINTENANT ACCESSIBLE DANS LE JSX
    const unitToObj = useMemo(() => {
        return currentCategory.units.find(u => u.name === toUnit);
    }, [currentCategory, toUnit]);


    const inputNumber = typeof inputValue === 'number' ? inputValue : parseFloat(String(inputValue));
    const isInputValid = !isNaN(inputNumber) && inputNumber >= 0;

    // Fonction de Conversion
    const result = useMemo(() => {
        if (!isInputValid || inputNumber === 0) return 0;
        
        // Utiliser les objets d'unité récupérés ci-dessus
        if (!unitFromObj || !unitToObj) return 0;

        // Cas des conversions non linéaires (ex: Température)
        if (unitFromObj.convert && unitToObj.convert) {
            return unitFromObj.convert(inputNumber, unitFromObj.name, unitToObj.name);
        } 
        
        // Cas des conversions linéaires (Longueur, Poids, etc.)
        if (unitFromObj.factor !== undefined && unitToObj.factor !== undefined) {
            const baseValue = inputNumber * unitFromObj.factor;
            return baseValue / unitToObj.factor;
        }

        return 0;

    }, [inputValue, fromUnit, toUnit, currentCategory, isInputValid, inputNumber, unitFromObj, unitToObj]); // Dépendances mises à jour

    // Gérer le changement de catégorie
    const handleCategoryChange = (newCategoryId: string) => {
        setCategory(newCategoryId);
        const newCategory = ALL_CATEGORIES.find(c => c.id === newCategoryId) || ALL_CATEGORIES[0];
        setFromUnit(newCategory.units[0].name);
        setInputValue(1); 
        if (newCategory.units[1]) {
            setToUnit(newCategory.units[1].name);
        } else {
            setToUnit(newCategory.units[0].name);
        }
    };

    return (
        <div className="converter-container w-full bg-white p-8 rounded-2xl shadow-2xl border border-gray-100">
            
            {/* SÉLECTION DE CATÉGORIE */}
            <div className="mb-8">
                <label htmlFor="category-select" className="block text-lg font-semibold text-gray-800 mb-3">
                    Choisir la Catégorie d'Unité :
                </label>
                <select
                    id="category-select"
                    value={category}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="w-full md:w-1/2 p-3 border-4 border-blue-300 rounded-xl focus:ring-blue-500 focus:border-blue-500 transition duration-150 bg-white appearance-none text-xl font-medium"
                >
                    {ALL_CATEGORIES.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                </select>
            </div>

            <hr className="mb-8 border-gray-100"/>

            {/* OPTIONS DE CONVERSION */}
            <div className="grid md:grid-cols-5 gap-4 items-center">
                
                {/* 1. Valeur à Convertir */}
                <div className="md:col-span-2">
                    <label htmlFor="input-value" className="block text-sm font-medium text-gray-700 mb-2">
                        Valeur à convertir :
                    </label>
                    <input
                        id="input-value"
                        type="number"
                        value={inputValue}
                        onChange={(e) => setInputValue(parseFloat(e.target.value) || 0)}
                        className={`w-full p-3 border-2 rounded-lg text-xl font-bold ${isInputValid ? 'border-gray-300' : 'border-red-500'} focus:ring-blue-500 focus:border-blue-500 transition duration-150`}
                        placeholder="Entrez une valeur"
                    />
                </div>

                {/* 2. Unité DE (FROM) */}
                <div className="md:col-span-1">
                    <label htmlFor="from-unit-select" className="block text-sm font-medium text-gray-700 mb-2">
                        De :
                    </label>
                    <select
                        id="from-unit-select"
                        value={fromUnit}
                        onChange={(e) => setFromUnit(e.target.value)}
                        className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 bg-white"
                    >
                        {currentCategory.units.map(unit => (
                            <option key={unit.name} value={unit.name}>{unit.name} ({unit.symbol})</option>
                        ))}
                    </select>
                </div>
                
                {/* Icône de conversion */}
                <div className="flex justify-center md:col-span-1 text-2xl text-blue-600">
                    →
                </div>

                {/* 3. Unité À (TO) */}
                <div className="md:col-span-1">
                    <label htmlFor="to-unit-select" className="block text-sm font-medium text-gray-700 mb-2">
                        À :
                    </label>
                    <select
                        id="to-unit-select"
                        value={toUnit}
                        onChange={(e) => setToUnit(e.target.value)}
                        className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 bg-white"
                    >
                        {currentCategory.units.map(unit => (
                            <option key={unit.name} value={unit.name}>{unit.name} ({unit.symbol})</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* ZONE DE RÉSULTAT */}
            <div className="result-area mt-10 p-6 bg-blue-50 rounded-xl border-4 border-blue-200">
                <p className="text-xl text-gray-700 mb-2">Le résultat de la conversion est :</p>
                <div className="text-5xl font-extrabold text-blue-800 break-words">
                    {/* Afficher le résultat formaté avec 6 décimales pour la précision */}
                    {isInputValid ? result.toFixed(6).replace(/\.?0+$/, '') : 'Entrée invalide'}
                </div>
                <div className="text-xl text-blue-700 font-semibold mt-1">
                    {/* CORRECTION LIGNE 233: unitToObj.name est maintenant accessible */}
                    {unitToObj?.name} ({unitToObj?.symbol})
                </div>
            </div>
        </div>
    );
};

export default UnitConverterTool;