// src/app/outils/calculatrice-tva/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { Percent, Info } from 'lucide-react'; 
import TvaCalculator from '@/components/TvaCalculator';

// -----------------------------------------------------------------
// ▼▼▼ LE SEO LE PLUS IMPORTANT POUR CE MOT-CLÉ ▼▼▼
// -----------------------------------------------------------------
export const metadata: Metadata = {
  title: "Calculatrice TVA 2024 | HT, TTC, Montant TVA - OutilRapide.fr",
  description: "Calculez la TVA française (20%, 10%, 5.5%) rapidement et obtenez instantanément les montants Hors Taxes (HT) et Toutes Taxes Comprises (TTC). Outil gratuit et à jour.",
  alternates: {
    canonical: "/outils/calculatrice-tva",
  },
};
// -----------------------------------------------------------------
// ▲▲▲ FIN DE LA ZONE SEO ▲▲▲
// -----------------------------------------------------------------


export default function CalculatriceTvaPage() {
  return (
    <div className="container mx-auto px-6 py-16">

      {/* Fil d'Ariane */}
      <nav className="mb-6 text-sm text-gray-600">
        <Link href="/" className="hover:underline">Accueil</Link>
        {' > '}
        <span>Calculatrice TVA</span>
      </nav>

      <main>
        {/* Section 1: Titre et Outil Interactif */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Calculatrice de TVA
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Calculez le montant HT (Hors Taxes), le montant TTC (Toutes Taxes Comprises) ou la TVA à partir de n'importe quel prix.
          </p>

          {/* ZONE DE L'OUTIL INTERACTIF */}
         <div className="max-w-xl mx-auto bg-white p-10 rounded-xl shadow-lg border border-gray-100">
  <TvaCalculator />
</div>
        </section>

        {/* Section 2: CONTENU SEO (Règles TVA) - Indispensable pour le classement */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Les taux de TVA en France (2024)
          </h2>
          <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
            <p className="text-gray-700 mb-6 flex items-center gap-2">
              <Info className="text-blue-500 h-5 w-5" />
              Connaître les différents taux est essentiel pour vos calculs. Voici les taux en vigueur en France :
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left text-gray-800">
              <li className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <span className="font-bold text-xl text-green-600">20% (Taux normal)</span> : S'applique à la majorité des biens et services.
              </li>
              <li className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <span className="font-bold text-xl text-yellow-600">10% (Taux intermédiaire)</span> : S'applique aux travaux de rénovation de logement, transports, restauration, médicaments non remboursables.
              </li>
              <li className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <span className="font-bold text-xl text-red-600">5.5% (Taux réduit)</span> : Concerne les produits alimentaires de première nécessité, livres, abonnements gaz/électricité, travaux d'amélioration énergétique.
              </li>
              <li className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <span className="font-bold text-xl text-red-700">2.1% (Taux super réduit)</span> : S'applique aux médicaments remboursables par la Sécurité Sociale et aux publications de presse.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 3: FAQ SEO */}
        <section className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Questions Fréquentes sur la TVA
          </h2>
          <div className="space-y-6">
            <FaqItem 
              question="Qu'est-ce que le montant HT ?" 
              answer="Le montant Hors Taxes (HT) est le prix d'un bien ou d'un service avant que la Taxe sur la Valeur Ajoutée (TVA) ne soit ajoutée." 
            />
            <FaqItem 
              question="Comment est calculé le montant de TVA ?" 
              answer="Le montant de TVA est la différence entre le Montant TTC et le Montant HT. Il peut aussi être calculé en multipliant le Montant HT par le Taux de TVA applicable (ex: Montant HT * 0.20)." 
            />
            <FaqItem 
              question="Le taux de 20% est-il le plus courant ?" 
              answer="Oui, le taux normal de 20% est celui qui s'applique par défaut à toutes les opérations pour lesquelles la loi n'a pas prévu de taux spécifique."
            />
          </div>
        </section>
      </main>

    </div>
  );
}

// Composant pour la FAQ (réutilisé du PDF Converter, pour le côté "ultra clean")
const FaqItem = ({ question, answer }: { question: string, answer: string }) => (
  <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
    <h3 className="text-lg font-semibold text-gray-900 mb-2">{question}</h3>
    <p className="text-gray-600">{answer}</p>
  </div>
);