import Link from "next/link";
// Import des icônes nécessaires (toutes les icônes de la liste)
import { 
    FileText, 
    Calculator, 
    Image as ImageIcon, 
    KeyRound, 
    Lightbulb, 
    Zap, 
    Percent, // Nouvelle icône pour les pourcentages
    Text,    // Nouvelle icône pour le compteur de mots
    Ruler,   // Nouvelle icône pour les unités
    Clock,   // Nouvelle icône pour les heures/chronomètre
    Palette, // Nouvelle icône pour les couleurs
    Type     // Nouvelle icône pour Lorem Ipsum
} from "lucide-react";

// ----------------------------------------------------------------------------------------------------
// COMPOSANT "ToolCard" (Nécessaire pour le code ci-dessous)
// ----------------------------------------------------------------------------------------------------
interface ToolCardProps {
    icon: React.ElementType;
    title: string;
    description: string;
    href: string;
    disabled?: boolean;
    color?: string;
}

const ToolCard: React.FC<ToolCardProps> = ({ icon: Icon, title, description, href, disabled, color }) => {
    // Classes de base pour les cartes : fond blanc, bordure subtile, ombre subtile
    const commonClasses = "flex flex-col items-start p-6 bg-white rounded-xl shadow-md border border-gray-100 transition-all duration-300";
    
    if (disabled) {
        return (
            <div className={`${commonClasses} bg-gray-50 opacity-70 cursor-not-allowed`}>
                <Icon className={`${color || 'text-gray-400'} mb-4`} size={32} />
                <h4 className="text-xl font-semibold text-gray-600 mb-2">{title} (Bientôt)</h4>
                <p className="text-gray-500">{description}</p>
            </div>
        );
    }

    return (
        // L'effet de survol est maintenant plus subtil : une ombre légèrement plus grande
        <Link href={href} className={`${commonClasses} hover:shadow-lg hover:-translate-y-1`}>
            <Icon className={`${color || 'text-gray-700'} mb-4`} size={32} />
            <h4 className="text-xl font-semibold text-gray-900 mb-2">{title}</h4>
            <p className="text-gray-600">{description}</p>
        </Link>
    );
};
// ----------------------------------------------------------------------------------------------------


export default function Home() {
    return (
        // L'espacement de la page est contrôlé ici
        <main className="container mx-auto px-6 py-20 md:py-24">
            
            {/* SECTION 1: HÉROS (Typographie calmée, boutons pro) */}
            <section className="text-center mb-24 max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900 leading-tight">
                    Simplifiez Votre Quotidien Numérique
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed mb-10">
                    Outils gratuits, simples et instantanés.
                    Convertissez, calculez, générez – tout ce dont vous avez besoin, sans tracas.
                </p>
                <div className="flex justify-center gap-4">
                    {/* Lien vers le premier outil ultra-SEO */}
                    <Link href="/outils/calculateur-pourcentage" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-7 rounded-lg shadow-sm transition duration-300 text-lg">
                        Commencer
                    </Link>
                    <Link href="/outils" className="bg-white text-gray-700 hover:bg-gray-100 border border-gray-300 font-semibold py-3 px-7 rounded-lg transition duration-300 text-lg">
                        Voir tous les outils
                    </Link>
                </div>
            </section>

            {/* SECTION 2: BÉNÉFICES (Cartes plus subtiles) */}
            <section className="mb-24 max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
                    La Simplicité à Portée de Main
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Note: Ces 3 cartes sont maintenant des composants "BenefitCard" implicites */}
                    <div className="text-center p-8 bg-white rounded-xl shadow-md border border-gray-100">
                        <Lightbulb className="h-12 w-12 text-blue-500 mx-auto mb-6" />
                        <h3 className="text-2xl font-semibold text-gray-900 mb-4">Ultra Simple</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Des interfaces épurées et intuitives pour une utilisation sans effort.
                        </p>
                    </div>
                    <div className="text-center p-8 bg-white rounded-xl shadow-md border border-gray-100">
                        <Zap className="h-12 w-12 text-green-500 mx-auto mb-6" />
                        <h3 className="text-2xl font-semibold text-gray-900 mb-4">Incroyablement Rapide</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Des traitements instantanés. Votre temps est précieux, nous le respectons.
                        </p>
                    </div>
                    <div className="text-center p-8 bg-white rounded-xl shadow-md border border-gray-100">
                        <KeyRound className="h-12 w-12 text-purple-500 mx-auto mb-6" />
                        <h3 className="text-2xl font-semibold text-gray-900 mb-4">100% Gratuit & Sécurisé</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Accès libre, sans inscription. Vos données ne sont jamais conservées.
                        </p>
                    </div>
                </div>
            </section>

            {/* SECTION 3: OUTILS TEXTE & DIVERS */}
            <section className="mb-24 max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-center text-gray-900 mb-16 flex items-center justify-center gap-4">
                    <Text className="text-blue-600" size={36} /> Outils de Texte & Rédaction
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <ToolCard 
                        icon={Text} 
                        title="Compteur de Mots et Caractères" 
                        description="Calculez le nombre de mots et de lettres en temps réel." 
                        href="/outils/compteur-mots-lettres" 
                        color="text-blue-600"
                    />
                    <ToolCard 
                        icon={Type} 
                        title="Générateur de Texte (Lorem Ipsum)" 
                        description="Créez du faux texte pour vos maquettes rapidement." 
                        href="/outils/generateur-lorem-ipsum" 
                        color="text-blue-600"
                    />
                    <ToolCard 
                        icon={KeyRound} 
                        title="Générateur de Mot de Passe" 
                        description="Créez des mots de passe ultra-sécurisés et complexes." 
                        href="/outils/generateur-mot-de-passe" 
                        color="text-blue-600"
                    />
                </div>
            </section>


            {/* SECTION 4: CALCULATRICES (Design "flottant" épuré) */}
            <section className="mb-24 max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-center text-gray-900 mb-16 flex items-center justify-center gap-4">
                    <Calculator className="text-green-600" size={36} /> Calculatrices & Finance
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    
                    {/* NOUVEL OUTIL MAJEUR */}
                    <ToolCard 
                        icon={Percent} 
                        title="Calculateur de Pourcentage" 
                        description="Calculs X% de Y, augmentations et réductions." 
                        href="/outils/calculateur-pourcentage" 
                        color="text-green-600"
                    />
                    
                    {/* VOS OUTILS INITIAUX */}
                    <ToolCard 
                        icon={Calculator} 
                        title="Calculatrice de TVA" 
                        description="Calculez la TVA (HT, TTC) pour tous les taux français." 
                        href="/outils/calculatrice-tva" 
                        color="text-green-600"
                    />
                    <ToolCard 
                        icon={Calculator} 
                        title="Calcul Salaire Brut/Net" 
                        description="Estimez votre salaire net mensuel avec les barèmes 2025." 
                        href="/outils/calcul-salaire-net" 
                        color="text-green-600"
                    />
                    
                </div>
            </section>

            {/* SECTION 5: CONVERSIONS & TEMPS */}
            <section className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-center text-gray-900 mb-16 flex items-center justify-center gap-4">
                    <Ruler className="text-purple-600" size={36} /> Conversions & Temps
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    
                    <ToolCard 
                        icon={Ruler} 
                        title="Convertisseur d'Unités" 
                        description="Convertissez poids, distances et températures facilement." 
                        href="/outils/convertisseur-unites" 
                        color="text-purple-600"
                    />
                    <ToolCard 
                        icon={Clock} 
                        title="Convertisseur d'Heure Mondiale" 
                        description="Trouvez l'heure dans les principales capitales du monde." 
                        href="/outils/convertisseur-heure-mondiale" 
                        color="text-purple-600"
                    />
                    <ToolCard 
                        icon={Clock} 
                        title="Chronomètre / Compte à Rebours" 
                        description="Un chronomètre en ligne simple et un compte à rebours." 
                        href="/outils/chronometre-en-ligne" 
                        color="text-purple-600"
                    />
                    <ToolCard 
                        icon={Palette} 
                        title="Générateur de Couleurs (Hex/RVB)" 
                        description="Trouvez les codes couleurs Hex, RVB et HSL pour le design." 
                        href="/outils/generateur-couleurs" 
                        color="text-purple-600"
                    />
                    
                </div>
            </section>

        </main>
    );
}