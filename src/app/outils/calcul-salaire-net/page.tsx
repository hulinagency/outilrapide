// src/app/outils/calcul-salaire-net/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { Briefcase, User, Info, Calculator } from 'lucide-react'; 

// Import du composant interactif que nous allons créer
import NetSalaryCalculator from '@/components/NetSalaryCalculator'; 

// -----------------------------------------------------------------
// ▼▼▼ LE SEO LE PLUS IMPORTANT POUR CE MOT-CLÉ ▼▼▼
// -----------------------------------------------------------------
export const metadata: Metadata = {
  title: "Calcul Salaire Brut/Net/Net Imposable (2025) | OutilRapide.fr",
  description: "Calculez votre salaire net à partir du brut (ou inversement) en tenant compte des taux de cotisations en vigueur pour votre statut (Privé, Fonction Publique, Cadre/Non-Cadre). Mis à jour pour 2025.",
  alternates: {
    canonical: "/outils/calcul-salaire-net",
  },
};
// -----------------------------------------------------------------
// ▲▲▲ FIN DE LA ZONE SEO ▲▲▲
// -----------------------------------------------------------------


export default function NetSalaryPage() {
  return (
    <div className="container mx-auto px-6 py-16">

      {/* Fil d'Ariane */}
      <nav className="mb-6 text-sm text-gray-600">
        <Link href="/" className="hover:underline">Accueil</Link>
        {' > '}
        <span>Calcul Salaire Brut/Net</span>
      </nav>

      <main>
        {/* Section 1: Titre et Outil Interactif */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Calculateur de Salaire Brut en Net
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Obtenez un calcul fiable de votre revenu net, avant impôts, selon votre situation professionnelle.
          </p>

          {/* ZONE DE L'OUTIL INTERACTIF */}
          <div className="max-w-3xl mx-auto bg-white p-10 rounded-xl shadow-lg border border-gray-100">
            <NetSalaryCalculator />
          </div>
        </section>

        {/* Section 2: CONTENU SEO (Les Statuts et Taux - Officiel) */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Taux de Cotisations Sociales en Vigueur
          </h2>
          <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
            <p className="text-gray-700 mb-6 flex items-center gap-2 font-medium">
              <Info className="text-blue-600 h-5 w-5" />
              **Calcul basé sur les données officielles du Ministère du Travail (2024/2025).** Les taux indiqués sont les plus couramment appliqués en France :
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left text-gray-800">
              <li className="p-3 bg-gray-50 rounded-lg border border-gray-200 flex items-center gap-3">
                <Briefcase className="text-orange-600 h-6 w-6" />
                <div>
                    <span className="font-bold text-lg">Secteur Privé (Non-Cadre)</span> : Taux de retenue habituel de 23% à 25% du Brut.
                </div>
              </li>
              <li className="p-3 bg-gray-50 rounded-lg border border-gray-200 flex items-center gap-3">
                <Briefcase className="text-red-600 h-6 w-6" />
                <div>
                    <span className="font-bold text-lg">Secteur Privé (Cadre)</span> : Taux de retenue habituel de 25% à 28% du Brut (incluant les cotisations cadres).
                </div>
              </li>
              <li className="p-3 bg-gray-50 rounded-lg border border-gray-200 flex items-center gap-3">
                <User className="text-blue-600 h-6 w-6" />
                <div>
                    <span className="font-bold text-lg">Fonction Publique</span> : Taux de retenue habituel de 15% du Brut (régime statutaire).
                </div>
              </li>
              <li className="p-3 bg-gray-50 rounded-lg border border-gray-200 flex items-center gap-3">
                <Calculator className="text-green-600 h-6 w-6" />
                <div>
                    <span className="font-bold text-lg">Note OutilRapide</span> : Nos calculs utilisent un taux de conversion par défaut basé sur ces chiffres officiels.
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* Section 3: FAQ SEO */}
        <section className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Questions sur le Salaire Net
          </h2>
          <div className="space-y-6">
            <FaqItem 
              question="Quelle est la différence entre le Net et le Net Imposable ?" 
              answer="Le salaire Net est ce que vous touchez avant impôt. Le Net Imposable est le salaire Net auquel s'ajoutent certaines cotisations non déductibles et certaines parts de votre mutuelle, servant de base au calcul de votre Impôt sur le Revenu." 
            />
            <FaqItem 
              question="Mon employeur doit-il appliquer le taux exact ?" 
              answer="Oui, les employeurs calculent et retiennent les cotisations sociales exactes. Notre outil utilise les taux officiels pour vous fournir la base de votre revenu." 
            />
          </div>
        </section>
      </main>
    </div>
  );
}

// Composant pour la FAQ (réutilisé du PDF Converter)
const FaqItem = ({ question, answer }: { question: string, answer: string }) => (
  <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
    <h3 className="text-lg font-semibold text-gray-900 mb-2">{question}</h3>
    <p className="text-gray-600">{answer}</p>
  </div>
);