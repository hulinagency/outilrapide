import React from 'react';
import LoremIpsumTool from './LoremIpsumTool';

// METADONNÉES : ESSENTIELLES POUR LE SEO
export const metadata = {
    title: 'Générateur de Faux Texte Lorem Ipsum en Ligne Gratuit | Outilrapide.fr',
    description: "Générez rapidement du texte Lorem Ipsum pour vos maquettes, designs et tests. Choisissez le nombre de paragraphes, mots ou phrases. Rapide, gratuit et sans inscription.",
};

const GenerateurLoremIpsumPage: React.FC = () => {
    return (
        <main className="container mx-auto px-6 py-12">
            
            {/* 1. ZONE DU TITRE H1 (Rendu Serveur pour le SEO) */}
            <header className="mb-12 text-center max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                    Générateur de Faux Texte Lorem Ipsum
                </h1>
                <p className="text-xl text-gray-600 mt-3">
                    Créez le texte de remplissage idéal pour vos maquettes et prototypes en quelques clics.
                </p>
            </header>
            
            {/* 2. IMPORT DU COMPOSANT CLIENT (L'Outil) */}
            <section className="tool-section-main max-w-4xl mx-auto mb-16">
                <LoremIpsumTool />
            </section>

            <hr className="mb-16 border-gray-200"/> 

            {/* 3. LE CONTENU SEO LONG (Rendu Serveur) */}
            <section className="seo-content max-w-4xl mx-auto text-gray-700">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">
                    Qu'est-ce que le Lorem Ipsum et pourquoi l'utiliser ?
                </h2>
                
                <p className="mb-8 leading-relaxed">
                    Le <strong>Lorem Ipsum</strong> est un texte standard utilisé par les imprimeurs et typographes depuis le XVIe siècle. Il sert de substitut à un véritable contenu afin de se concentrer uniquement sur la mise en page, le design graphique et la structure de l'information (le "wireframe"). Notre **générateur de faux texte** vous permet de créer rapidement des blocs de texte de remplissage pour tous vos projets de développement web, de création d'applications ou de design éditorial. C'est l'outil indispensable pour les designers et les développeurs qui ont besoin de visualiser le rendu final de leurs créations sans être distraits par la signification du texte.
                </p>

                <h3 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">
                    Comment générer le meilleur texte de remplissage ?
                </h3>
                <p className="mb-4 leading-relaxed">
                    Avec Outilrapide.fr, vous avez le contrôle total sur la quantité de texte généré. Vous pouvez choisir de générer le **Lorem Ipsum par paragraphe**, par phrases, ou par un nombre exact de mots. Cette flexibilité est cruciale. Par exemple, si vous testez une section de votre site limitée à trois paragraphes, vous réglez simplement l'outil sur "3 Paragraphes" pour obtenir le résultat parfait. Notre **générateur de Lorem Ipsum en ligne** assure que le texte produit est bien formaté, varié et commence toujours par la célèbre phrase *“Lorem ipsum dolor sit amet, consectetur adipiscing elit…”*
                </p>

                <h3 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">
                    L'avantage d'un générateur de texte aléatoire gratuit
                </h3>
                <p className="mb-4 leading-relaxed">
                    Notre service est **gratuit et illimité**. Que vous ayez besoin de 50 mots pour un titre ou d'un texte de 50 paragraphes pour une maquette complète, le générateur fonctionne instantanément sans nécessiter de téléchargement ou d'inscription. Nous nous engageons à fournir le meilleur **outil de génération de faux texte** en ligne, garantissant que vos flux de travail de conception ne soient jamais interrompus par la recherche de contenu. Simplifiez votre processus de développement et de design avec Outilrapide.fr.
                </p>
            </section>
        </main>
    );
};

export default GenerateurLoremIpsumPage;