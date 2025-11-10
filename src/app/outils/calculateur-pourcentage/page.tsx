import PercentageTool from './PercentageTool';

const CalculateurPourcentagePage: React.FC = () => {
    return (
        <main className="container mx-auto px-6 py-12">
            {/* 1. Zone du Titre H1 (Rendu Serveur pour le SEO) */}
            <header className="mb-12 text-center max-w-4xl mx-auto">
                {/* H1 ultra-optimisé, la première chose que Google lit */}
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                    Calculateur de Pourcentage en Ligne Gratuit et Simple | Outilrapide.fr
                </h1>
                <p className="text-xl text-gray-600 mt-3">
                    Calculez rapidement vos pourcentages, augmentations et réductions en quelques secondes pour vos finances et vos analyses.
                </p>
            </header>
            
            {/* 2. Import du Composant Client (L'Outil) */}
            <section className="tool-section-main max-w-2xl mx-auto mb-16">
                <PercentageTool />
            </section>

            <hr className="mb-16"/> 

            {/* 3. Le Contenu SEO Long (Rendu Serveur) */}
            <section className="seo-content max-w-4xl mx-auto text-gray-700">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">Comprendre et Utiliser Notre Calculateur de Pourcentage</h2>
                
                <p className="mb-8 leading-relaxed">
                    Bienvenue sur le <strong>Calculateur de Pourcentage</strong> d'Outilrapide.fr, l'outil le plus simple et le plus rapide pour effectuer tous vos calculs de pourcentage, que ce soit pour des remises commerciales, des statistiques ou des analyses financières. Grâce à notre interface ultra-clean, vous passez du besoin au résultat en un seul clic, sans aucune inscription.
                </p>

                {/* --- Section Longue Traîne 1 (H2) --- */}
                <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">Comment calculer une augmentation en pourcentage ?</h2>
                <p className="mb-4 leading-relaxed">
                    L'augmentation en pourcentage est une donnée fondamentale pour suivre l'évolution de vos finances, de vos ventes ou de toute autre variable. Pour déterminer un taux d'augmentation, vous devez utiliser la fonction de 'Variation en %' de notre outil. La formule classique consiste à soustraire la valeur initiale de la valeur finale, diviser ce résultat par la valeur initiale, puis multiplier par 100. Notre outil effectue ce calcul instantanément pour vous. Par exemple, si un prix passe de 50 € à 75 €, l'augmentation est de 50 %.
                </p>

                {/* --- Section Longue Traîne 2 (H2) --- */}
                <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">Calculer une réduction : la formule du pourcentage appliqué</h2>
                <p className="mb-4 leading-relaxed">
                    Que vous soyez en magasin ou que vous gériez une facture, calculer une <strong>réduction commerciale</strong> est essentiel. Pour obtenir le prix final après une remise, vous utilisez l'onglet "Calculer X % de Y". Vous calculez d'abord la valeur de la remise elle-même (par exemple 30 % de 150 €) et soustrayez ce montant du prix initial. Notre calculateur vous donne le montant exact de la remise, ce qui facilite la vérification de vos achats ou de vos factures.
                </p>

                {/* --- Section FAQ pour le Schema Markup --- */}
                <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">Foire Aux Questions (FAQ)</h2>
                {/* Utilisez des détails/summary pour une meilleure accessibilité et SEO */}
                <details className="mb-3 p-4 border rounded-lg bg-gray-50">
                    <summary className="font-medium cursor-pointer text-gray-900">Comment calculer 15 % d'un montant facilement ?</summary>
                    <p className="mt-2 text-gray-600">Pour calculer 15 % de 300 €, vous entrez "15" dans le champ pourcentage et "300" dans le champ de valeur de base dans le premier onglet. Le résultat est de 45. La formule mathématique est (15/100) * 300.</p>
                </details>

                <details className="mb-3 p-4 border rounded-lg bg-gray-50">
                    <summary className="font-medium cursor-pointer text-gray-900">À quoi sert un calculateur de pourcentage en ligne ?</summary>
                    <p className="mt-2 text-gray-600">Un calculateur en ligne vous fait gagner du temps en éliminant les erreurs manuelles. Il est utilisé pour les remises, les calculs de taxes (TVA), l'analyse de croissance d'investissement, ou l'interprétation de statistiques.</p>
                </details>
                
                <p className="note-seo mt-12 italic text-sm text-center text-gray-500">
                    ***Note pour Outilrapide.fr :*** Cette section est la clé de votre classement Google. Elle doit être développée pour atteindre 1500 mots, en utilisant un langage naturel pour capter toute la longue traîne liée aux pourcentages.
                </p>
            </section>
        </main>
    );
};

export default CalculateurPourcentagePage;