import React from 'react';
import WorldTimeConverterTool from './WorldTimeConverterTool';

// METADONNÉES : CRUCIALES POUR LE SEO
export const metadata = {
    title: 'Convertisseur d\'Heure Mondiale et de Fuseaux Horaires Gratuit | Outilrapide.fr',
    description: "Convertissez instantanément l'heure entre les fuseaux horaires du monde entier (Paris, New York, Londres, Tokyo). Idéal pour les réunions internationales et les voyages. Outil gratuit et précis.",
};

const ConvertisseurHeureMondialePage: React.FC = () => {
    return (
        <main className="container mx-auto px-6 py-12">
            
            {/* 1. ZONE DU TITRE H1 (Rendu Serveur pour le SEO) */}
            <header className="mb-12 text-center max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                    Convertisseur d'Heure et de Fuseaux Horaires
                </h1>
                <p className="text-xl text-gray-600 mt-3">
                    Ne manquez plus jamais une réunion internationale ! Convertissez l'heure entre deux villes instantanément.
                </p>
            </header>
            
            {/* 2. IMPORT DU COMPOSANT CLIENT (L'Outil) */}
            <section className="tool-section-main max-w-4xl mx-auto mb-16">
                <WorldTimeConverterTool />
            </section>

            <hr className="mb-16 border-gray-200"/> 

            {/* 3. LE CONTENU SEO LONG (Rendu Serveur) */}
            <section className="seo-content max-w-4xl mx-auto text-gray-700">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">
                    Calculer le décalage horaire sans erreur
                </h2>
                
                <p className="mb-8 leading-relaxed">
                    Le décalage horaire peut être une source de confusion, en particulier avec la gestion des heures d'été (DST). Notre **convertisseur d'heure mondiale en ligne** prend en compte toutes ces subtilités pour vous donner l'heure exacte, où que vous soyez. Que vous soyez un nomade numérique, un investisseur gérant des marchés étrangers, ou que vous planifiez un appel Zoom avec des collègues à l'autre bout du monde, cet outil est votre meilleur allié.
                </p>

                <h3 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">
                    Les fuseaux horaires essentiels pour le business international
                </h3>
                <p className="mb-4 leading-relaxed">
                    Les conversions les plus fréquentes incluent le passage de **l'heure de Paris à l'heure de New York**, ou de **Londres à Tokyo**. L'outil utilise les identifiants IANA reconnus (comme `Europe/Paris` ou `America/New_York`) pour garantir une précision à la seconde près, même lors du passage à l'heure d'été/hiver. Vous pouvez ainsi trouver le meilleur moment pour planifier vos communications sans risque d'erreur.
                </p>

                <h3 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">
                    Fonctionnalités avancées du convertisseur de fuseau horaire
                </h3>
                <p className="mb-4 leading-relaxed">
                    L'interface d'Outilrapide.fr vous permet de sélectionner facilement une date et une heure de départ, non seulement l'heure actuelle. Vous pouvez convertir une heure spécifique future (par exemple, "Quelle heure sera-t-il à Sydney le 1er janvier à 9h du matin, heure de Paris ?"). Simple, rapide et **gratuit**, il s'agit de la solution idéale pour tous vos calculs de temps internationaux.
                </p>
            </section>
        </main>
    );
};

export default ConvertisseurHeureMondialePage;