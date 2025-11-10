import React from 'react';
import WordCountTool from './WordCountTool';
// Assurez-vous d'utiliser une extension .tsx pour le composant importé

// METADONNÉES : ESSENTIELLES POUR LE SEO DANS NEXT.JS
export const metadata = {
    title: 'Compteur de Mots, Lettres et Caractères en Ligne Gratuit | Outilrapide.fr',
    description: "Comptez rapidement le nombre de mots, de lettres (sans espace) et de caractères de votre texte. Outil idéal pour le SEO, les rédactions et les limites de réseaux sociaux (Twitter, LinkedIn). Instantané et 100% gratuit.",
};

const CompteurMotsLettresPage: React.FC = () => {
    return (
        <main className="container mx-auto px-6 py-12">
            
            {/* 1. ZONE DU TITRE H1 (Rendu Serveur pour le SEO) */}
            <header className="mb-12 text-center max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                    Compteur de Mots, de Lettres et de Caractères en Ligne
                </h1>
                <p className="text-xl text-gray-600 mt-3">
                    L'outil rapide pour vos textes : analysez votre contenu pour le SEO et le respect des limites de longueur.
                </p>
            </header>
            
            {/* 2. IMPORT DU COMPOSANT CLIENT (L'Outil) */}
            <section className="tool-section-main max-w-4xl mx-auto mb-16">
                <WordCountTool />
            </section>

            <hr className="mb-16 border-gray-200"/> 

            {/* 3. LE CONTENU SEO LONG (Rendu Serveur) */}
            <section className="seo-content max-w-4xl mx-auto text-gray-700">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">
                    Optimisez votre Contenu pour le SEO et les Réseaux Sociaux
                </h2>
                
                <p className="mb-8 leading-relaxed">
                    Sur Outilrapide.fr, notre <strong>Compteur de Mots et de Lettres</strong> est bien plus qu'un simple outil de dénombrement. Il vous fournit des statistiques précises et instantanées, essentielles pour respecter les contraintes de publication et pour améliorer votre stratégie de contenu. Que vous écriviez un article de blog, une description de produit ou une publication Twitter limitée en caractères, l'exactitude du décompte est primordiale.
                </p>

                <h3 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">
                    Pourquoi est-il crucial de compter les caractères sans espace ?
                </h3>
                <p className="mb-4 leading-relaxed">
                    Les plateformes comme les moteurs de recherche ou certaines bases de données ont des limitations basées sur les caractères réels, excluant les espaces. Le décompte des <strong>caractères sans espace</strong> vous donne une mesure exacte de la densité de votre texte. Cette information peut être vitale en développement web ou lors de la vérification de la longueur d'une balise META titre ou description pour le SEO, où chaque caractère compte.
                </p>

                <h3 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">
                    Maîtriser le décompte de mots pour le référencement (SEO)
                </h3>
                <p className="mb-4 leading-relaxed">
                    Google favorise souvent les contenus longs et exhaustifs qui répondent en profondeur aux questions des utilisateurs. Utiliser un compteur de mots permet de s'assurer que vos articles atteignent le seuil de longueur requis (souvent plus de 1000 mots pour les sujets complexes) afin de surpasser la concurrence. Notre outil vous donne le décompte en temps réel, vous permettant d'ajuster votre prose au fur et à mesure.
                </p>
            </section>
        </main>
    );
};

export default CompteurMotsLettresPage;