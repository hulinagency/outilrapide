// src/app/outils/generateur-mot-de-passe/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { Shield, Lock, KeyRound } from 'lucide-react'; 
import PasswordGenerator from '@/components/PasswordGenerator';

// -----------------------------------------------------------------
// ▼▼▼ LE SEO LE PLUS IMPORTANT POUR CE MOT-CLÉ ▼▼▼
// -----------------------------------------------------------------
export const metadata: Metadata = {
  title: "Générateur de Mot de Passe Sécurisé et Aléatoire | OutilRapide.fr",
  description: "Créez instantanément des mots de passe forts et uniques. Personnalisez la longueur et incluez des chiffres, des symboles et des majuscules. 100% sécurisé et gratuit.",
  alternates: {
    canonical: "/outils/generateur-mot-de-passe",
  },
};
// -----------------------------------------------------------------
// ▲▲▲ FIN DE LA ZONE SEO ▲▲▲
// -----------------------------------------------------------------


export default function PasswordGeneratorPage() {
  return (
    <div className="container mx-auto px-6 py-16">

      {/* Fil d'Ariane */}
      <nav className="mb-6 text-sm text-gray-600">
        <Link href="/" className="hover:underline">Accueil</Link>
        {' > '}
        <span>Générateur de Mot de Passe</span>
      </nav>

      <main>
        {/* Section 1: Titre et Outil Interactif */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Générateur de Mot de Passe
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Créez votre mot de passe parfait en quelques clics. Sécurité maximale garantie.
          </p>

          {/* ZONE DE L'OUTIL INTERACTIF */}
          <div className="max-w-xl mx-auto bg-white p-10 rounded-xl shadow-lg border border-gray-100">
  <PasswordGenerator />
</div>
        </section>

        {/* Section 2: CONTENU SEO (Pourquoi un mot de passe fort) */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            L'Importance d'un mot de passe fort
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <BenefitItem 
              icon={Shield} 
              title="Prévention du Hacking" 
              description="Un mot de passe long et complexe empêche les attaques par force brute et par dictionnaire, protégeant ainsi vos données personnelles."
              color="text-green-600"
            />
            <BenefitItem 
              icon={Lock} 
              title="Sécurité Multi-Comptes" 
              description="N'utilisez jamais le même mot de passe sur plusieurs sites. Notre générateur vous offre une clé unique pour chaque service."
              color="text-red-600"
            />
          </div>
        </section>

        {/* Section 3: FAQ SEO */}
        <section className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Questions Fréquentes
          </h2>
          <div className="space-y-6">
            <FaqItem 
              question="Quelle est la longueur idéale pour un mot de passe ?" 
              answer="Les experts en cybersécurité recommandent une longueur minimale de 12 à 16 caractères pour une sécurité optimale. Plus c'est long, mieux c'est." 
            />
            <FaqItem 
              question="Est-ce que l'outil enregistre mes mots de passe ?" 
              answer="Absolument pas. Le mot de passe est généré directement dans votre navigateur. Aucune donnée n'est envoyée ou stockée sur nos serveurs." 
            />
          </div>
        </section>
      </main>

    </div>
  );
}

// Composant pour la FAQ (réutilisé)
const FaqItem = ({ question, answer }: { question: string, answer: string }) => (
  <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
    <h3 className="text-lg font-semibold text-gray-900 mb-2">{question}</h3>
    <p className="text-gray-600">{answer}</p>
  </div>
);

// Composant pour les "Bénéfices" (réutilisé)
const BenefitItem = ({ icon: Icon, title, description, color }: { icon: React.ElementType, title: string, description: string, color: string }) => (
  <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-md border border-gray-100">
    <Icon className={`h-12 w-12 ${color} mb-4`} />
    <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);