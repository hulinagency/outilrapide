import React from 'react';
import ColorGeneratorTool from './ColorGeneratorTool';

// METADONNÉES : CRUCIALES POUR LE SEO
export const metadata = {
    title: 'Générateur de Palettes de Couleurs Aléatoires (Hex, RGB, HSL) | Outilrapide.fr',
    description: "Générez rapidement des codes de couleurs aléatoires en Hexadécimal (#RRGGBB), RGB ou HSL. Créez des palettes harmonieuses pour vos designs web et graphiques. Gratuit et instantané.",
};

const GenerateurCouleursPage: React.FC = () => {
    return (
        <main className="container mx-auto px-6 py-12">
            
            {/* 1. ZONE DU TITRE H1 (Rendu Serveur pour le SEO) */}
            <header className="mb-12 text-center max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                    Générateur de Couleurs et de Codes (Hex, RGB)
                </h1>
                <p className="text-xl text-gray-600 mt-3">
                    Trouvez l'inspiration avec des couleurs aléatoires et obtenez instantanément tous les codes dont vous avez besoin.
                </p>
            </header>
            
            {/* 2. IMPORT DU COMPOSANT CLIENT (L'Outil) */}
            <section className="tool-section-main max-w-4xl mx-auto mb-16">
                <ColorGeneratorTool />
            </section>

            <hr className="mb-16 border-gray-200"/> 

            {/* 3. LE CONTENU SEO LONG (Rendu Serveur) */}
            <section className="seo-content max-w-4xl mx-auto text-gray-700">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">
                    Trouver des palettes et des codes de couleurs Hex, RGB, HSL
                </h2>
                
                <p className="mb-8 leading-relaxed">
                    Le choix de la couleur est la première étape de tout projet de design. Notre **générateur de couleurs aléatoires** vous offre un point de départ rapide et efficace pour créer des palettes visuellement attrayantes. Que vous ayez besoin d'une couleur d'accentuation, d'un arrière-plan ou d'une couleur primaire, cet outil vous permet de générer des combinaisons en un clic et de les copier immédiatement.
                </p>

                <h3 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">
                    Comprendre les formats Hexadécimal (#RRGGBB) et RGB
                </h3>
                <p className="mb-4 leading-relaxed">
                    Les codes **Hexadécimaux** sont la norme du web (CSS, HTML) pour définir une couleur précise, sous la forme `#RRGGBB`. Notre générateur fournit ce code en priorité, car c'est le plus utilisé par les développeurs. Le format **RGB (Rouge, Vert, Bleu)** est une représentation par intensité de lumière, facile à manipuler pour les graphistes. Nous fournissons ces deux formats, ainsi que le format **HSL (Teinte, Saturation, Lumière)**, pour une flexibilité maximale.
                </p>

                <h3 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">
                    Générateur de couleurs pour l'accessibilité et l'harmonie
                </h3>
                <p className="mb-4 leading-relaxed">
                    L'outil ne se contente pas de générer des couleurs ; il est une source d'inspiration pour l'harmonie. Cliquez simplement sur le bouton "Générer" pour obtenir une nouvelle série de **codes de couleurs gratuits**. Vous pouvez copier n'importe quel code **Hex** ou **RGB** pour l'intégrer instantanément dans votre feuille de style ou votre logiciel de conception.
                </p>
            </section>
        </main>
    );
};

export default GenerateurCouleursPage;