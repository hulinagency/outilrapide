'use client';

import React, { useState, useMemo } from 'react';

// Liste des fuseaux horaires les plus pertinents (IANA Time Zone Database)
// Le format IANA est crucial pour la précision des heures d'été/hiver.
const TIMEZONES = [
    { name: 'Heure locale (Navigateur)', zone: '' }, // Zone vide pour utiliser la zone par défaut du client
    { name: 'Paris, France', zone: 'Europe/Paris' },
    { name: 'Londres, UK', zone: 'Europe/London' },
    { name: 'New York, USA', zone: 'America/New_York' },
    { name: 'Los Angeles, USA', zone: 'America/Los_Angeles' },
    { name: 'Tokyo, Japon', zone: 'Asia/Tokyo' },
    { name: 'Sydney, Australie', zone: 'Australia/Sydney' },
    { name: 'Dubaï, EAU', zone: 'Asia/Dubai' },
    { name: 'Moscou, Russie', zone: 'Europe/Moscow' },
];

const WorldTimeConverterTool: React.FC = () => {
    // État pour la date/heure de départ (utilisation d'un objet Date pour la manipulation)
    const [dateTimeFrom, setDateTimeFrom] = useState(new Date()); 
    
    // Fuseaux horaires sélectionnés
    const [zoneFrom, setZoneFrom] = useState(TIMEZONES[1].zone); // Paris par défaut
    const [zoneTo, setZoneTo] = useState(TIMEZONES[3].zone);   // New York par défaut

    // Mettre à jour la date/heure de départ avec l'heure actuelle du navigateur
    const setTimeToNow = () => {
        setDateTimeFrom(new Date());
    };

    // Calcul de la conversion d'heure
    const convertedTime = useMemo(() => {
        if (!zoneTo) return 'Sélectionnez une zone cible.';

        // L'objet Date de JavaScript est toujours basé sur le temps UTC, puis il est affiché en fonction du fuseau horaire
        // Ici, on utilise l'objet Intl.DateTimeFormat pour formater la date/heure d'origine
        // et le convertir vers le fuseau horaire de destination (zoneTo).

        try {
            // Formater la date et l'heure dans la zone de destination
            const formatter = new Intl.DateTimeFormat('fr-FR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                timeZone: zoneTo, // C'est ici que la magie opère
                timeZoneName: 'short'
            });

            return formatter.format(dateTimeFrom);
        } catch (e) {
            console.error("Erreur de formatage du fuseau horaire:", e);
            return "Erreur de conversion. Vérifiez les fuseaux sélectionnés.";
        }
    }, [dateTimeFrom, zoneTo]);

    // Affichage formaté de la date/heure source (pour l'utilisateur)
    const displayTimeFrom = useMemo(() => {
        try {
             // Utilise la zoneFrom pour l'affichage, même si la logique interne de Date est en UTC
            const formatter = new Intl.DateTimeFormat('fr-FR', {
                year: 'numeric', month: 'long', day: 'numeric',
                hour: '2-digit', minute: '2-digit', second: '2-digit',
                timeZone: zoneFrom || Intl.DateTimeFormat().resolvedOptions().timeZone,
                timeZoneName: 'short'
            });
            return formatter.format(dateTimeFrom);
        } catch (e) {
            return "Date et heure sources invalides.";
        }
    }, [dateTimeFrom, zoneFrom]);
    
    // Déterminer le nom lisible de la zone de destination
    const zoneToName = useMemo(() => {
        return TIMEZONES.find(tz => tz.zone === zoneTo)?.name || zoneTo;
    }, [zoneTo]);


    return (
        <div className="converter-container w-full bg-white p-8 rounded-2xl shadow-2xl border border-gray-100">
            
            {/* SÉLECTION DE L'HEURE DE DÉPART */}
            <div className="mb-8 p-4 bg-gray-50 rounded-xl border border-gray-200">
                <h3 className="text-xl font-bold mb-3 text-gray-800">Heure et Date à Convertir</h3>
                
                <div className="flex flex-col md:flex-row gap-4 items-center">
                    {/* INPUT DATE (Non implémenté pour l'instant pour la simplicité, mais peut être ajouté) */}
                    <button
                        onClick={setTimeToNow}
                        className="w-full md:w-auto bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-6 rounded-lg shadow-md transition-colors"
                    >
                        Utiliser l'heure actuelle (Maintenant)
                    </button>
                    
                    <span className="text-gray-600 font-medium">Heure sélectionnée :</span>
                    <span className="text-blue-700 font-extrabold text-lg">{displayTimeFrom}</span>
                </div>
            </div>

            {/* OPTIONS DE FUSEAUX HORAIRES */}
            <div className="grid md:grid-cols-5 gap-4 items-center">
                
                {/* 1. Zone DE (FROM) */}
                <div className="md:col-span-2">
                    <label htmlFor="zone-from-select" className="block text-sm font-medium text-gray-700 mb-2">
                        De l'heure de :
                    </label>
                    <select
                        id="zone-from-select"
                        value={zoneFrom}
                        onChange={(e) => setZoneFrom(e.target.value)}
                        className="w-full p-3 border-4 border-blue-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 bg-white text-lg font-medium"
                    >
                        {TIMEZONES.map(tz => (
                            <option key={tz.zone} value={tz.zone}>{tz.name}</option>
                        ))}
                    </select>
                </div>
                
                {/* Icône de conversion */}
                <div className="flex justify-center md:col-span-1 text-4xl text-blue-600">
                    →
                </div>

                {/* 2. Zone À (TO) */}
                <div className="md:col-span-2">
                    <label htmlFor="zone-to-select" className="block text-sm font-medium text-gray-700 mb-2">
                        À l'heure de :
                    </label>
                    <select
                        id="zone-to-select"
                        value={zoneTo}
                        onChange={(e) => setZoneTo(e.target.value)}
                        className="w-full p-3 border-4 border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 bg-white text-lg font-medium"
                    >
                         {TIMEZONES.map(tz => (
                            <option key={tz.zone} value={tz.zone}>{tz.name}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* ZONE DE RÉSULTAT */}
            <div className="result-area mt-10 p-8 bg-blue-100 rounded-2xl border-4 border-blue-300 text-center">
                <p className="text-xl text-gray-700 mb-3 font-semibold">
                    Il sera/est à **{zoneToName}** :
                </p>
                <div className="text-6xl font-extrabold text-blue-800 break-words">
                    {convertedTime.split(',')[1]?.trim() || ''}
                </div>
                <div className="text-2xl text-blue-700 font-semibold mt-2">
                    {convertedTime.split(',')[0]?.trim() || ''}
                </div>
            </div>
        </div>
    );
};

export default WorldTimeConverterTool;