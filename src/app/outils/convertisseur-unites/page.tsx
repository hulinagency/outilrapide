import React from 'react';
import UnitConverterTool from './UnitConverterTool';

// METADONNÉES : CRUCIALES POUR LE SEO
export const metadata = {
    title: 'Convertisseur d\'Unités en Ligne Gratuit - Longueur, Poids, Température | Outilrapide.fr',
    description: "Convertissez instantanément toutes vos unités : mètres en pieds, kilogrammes en livres, Celsius en Fahrenheit et bien plus. Outil rapide, précis et facile à utiliser pour tous les professionnels et étudiants.",
};

const ConvertisseurUnitesPage: React.FC = () => {
    return (
        <main className="container mx-auto px-6 py-12">
            
            {/* 1. ZONE DU TITRE H1 (Rendu Serveur pour le SEO) */}
            <header className="mb-12 text-center max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                    Convertisseur d'Unités Universel en Ligne
                </h1>
                <p className="text-xl text-gray-600 mt-3">
                    L'outil le plus rapide pour convertir des longueurs, des poids, des températures et bien d'autres mesures.
                </p>
            </header>
            
            {/* 2. IMPORT DU COMPOSANT CLIENT (L'Outil) */}
            <section className="tool-section-main max-w-2xl mx-auto mb-16">
                <UnitConverterTool />
            </section>

            <hr className="mb-16 border-gray-200"/> 

            {/* 3. LE CONTENU SEO LONG (Rendu Serveur) */}
            <section className="seo-content max-w-4xl mx-auto text-gray-700">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">
                    Pourquoi utiliser un convertisseur d'unités précis ?
                </h2>
                
                <p className="mb-8 leading-relaxed">
                    Dans un monde globalisé, la conversion précise des unités de mesure est une nécessité quotidienne pour les voyages, le commerce international, l'ingénierie et la cuisine. Notre **convertisseur d'unités en ligne** garantit des résultats instantanés et fiables, couvrant les systèmes métriques et impériaux. Ne vous fiez plus à des formules complexes ; Outilrapide.fr fait le travail pour vous.
                </p>

                <h3 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">
                    Conversions les plus demandées : Longueur, Poids, et Température
                </h3>
                <p className="mb-4 leading-relaxed">
                    L'outil permet de passer sans effort du **mètre au pied**, du **kilogramme à la livre (kg en lb)**, ou du **Celsius au Fahrenheit**. Ces conversions sont vitales pour les artisans, les cuisiniers suivant des recettes étrangères, ou toute personne travaillant avec des spécifications techniques internationales. L'exactitude des facteurs de conversion de notre outil évite les erreurs coûteuses.
                </p>

                <h3 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">
                    Comment ajouter d'autres unités (surface, volume, vitesse) ?
                </h3>
                <p className="mb-4 leading-relaxed">
                    Notre convertisseur est conçu pour être évolutif. Bien que les catégories principales soient affichées par défaut, vous pourrez bientôt convertir des unités de surface (**m² en pieds²**), de volume (**litres en gallons**) et de vitesse (**km/h en mph**). L'objectif d'Outilrapide.fr est de devenir la ressource incontournable et **gratuite** pour tous vos besoins de conversion.
                </p>
            </section>
        </main>
    );
};

export default ConvertisseurUnitesPage;