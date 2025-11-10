import React from 'react';
import StopwatchTool from './StopwatchTool';

// METADONNÉES : CRUCIALES POUR LE SEO
export const metadata = {
    title: 'Chronomètre en Ligne Gratuit - Simple, Précis et Facile à Utiliser | Outilrapide.fr',
    description: "Lancez, arrêtez et enregistrez des tours avec notre chronomètre en ligne. Idéal pour le sport, le travail (méthode Pomodoro) ou la cuisine. 100% gratuit et instantané.",
};

const ChronometreEnLignePage: React.FC = () => {
    return (
        <main className="container mx-auto px-6 py-12">
            
            {/* 1. ZONE DU TITRE H1 (Rendu Serveur pour le SEO) */}
            <header className="mb-12 text-center max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                    Chronomètre en Ligne Précis et Simple
                </h1>
                <p className="text-xl text-gray-600 mt-3">
                    Mesurez le temps écoulé avec précision, enregistrez vos tours et suivez vos performances instantanément.
                </p>
            </header>
            
            {/* 2. IMPORT DU COMPOSANT CLIENT (L'Outil) */}
            <section className="tool-section-main max-w-2xl mx-auto mb-16">
                <StopwatchTool />
            </section>

            <hr className="mb-16 border-gray-200"/> 

            {/* 3. LE CONTENU SEO LONG (Rendu Serveur) */}
            <section className="seo-content max-w-4xl mx-auto text-gray-700">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">
                    Utiliser un chronomètre en ligne pour la productivité
                </h2>
                
                <p className="mb-8 leading-relaxed">
                    Un **chronomètre en ligne** est un outil essentiel pour la gestion du temps, bien au-delà du sport. Il est parfait pour mettre en œuvre des techniques de productivité comme la méthode Pomodoro, où le suivi précis des intervalles de travail et de pause est crucial. Notre outil **gratuit** est conçu pour la simplicité, vous permettant de démarrer le décompte en un seul clic, sans publicité intrusive ni fonctionnalités superflues.
                </p>

                <h3 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">
                    Fonctionnalité d'enregistrement des tours (Lap Time)
                </h3>
                <p className="mb-4 leading-relaxed">
                    Pour les entraînements sportifs, les expériences scientifiques, ou le chronométrage de tâches complexes, la fonction **Tour (Lap)** est indispensable. Elle vous permet d'enregistrer le temps cumulé et le temps écoulé depuis le dernier tour. Ce tableau de bord des tours, précis au millième de seconde, est affiché clairement sous le chronomètre principal, vous offrant une analyse détaillée de vos performances sans avoir besoin d'une application lourde.
                </p>

                <h3 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">
                    Chronomètre et minuterie : quelle différence pour votre travail ?
                </h3>
                <p className="mb-4 leading-relaxed">
                    Bien que souvent confondus, un **chronomètre** mesure le temps écoulé **à partir de zéro**, tandis qu'une **minuterie (timer)** décompte le temps restant **à partir d'une durée prédéfinie**. Notre outil est un **chronomètre** pur, conçu pour la mesure d'activité. Pour les besoins de compte à rebours (comme la cuisine ou la pause Pomodoro), nous vous invitons à consulter notre outil de minuterie en ligne.
                </p>
            </section>
        </main>
    );
};

export default ChronometreEnLignePage;