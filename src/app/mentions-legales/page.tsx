// app/mentions-legales/page.tsx

import React from 'react';

/**
 * Composant de la page des Mentions Légales.
 * * Cette page est cruciale pour la conformité légale et le SEO.
 * L'utilisation de balises sémantiques (<h1>, <h2>, <p>) aide Google à comprendre la structure.
 */
const MentionsLegalesPage: React.FC = () => {
  // META DATA pour le SEO (Next.js - si utilisé en haut du fichier)
  /*
  export const metadata = {
    title: 'Mentions Légales - Outilrapide.fr',
    description: 'Informations légales et identité de l\'éditeur du site Outilrapide.fr.',
    // Pas de canonical car c'est une page légale unique.
  };
  */

  return (
    <main className="container mx-auto p-4 md:p-8 max-w-4xl">
      
      {/* Balise H1 unique et claire pour le SEO */}
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Mentions Légales
      </h1>

      <p className="text-sm text-gray-600 mb-8">
        Conformément aux dispositions de la loi n° 2004-575 du 21 juin 2004 pour la confiance en l'économie numérique (LCEN) et du Règlement Général sur la Protection des Données (RGPD), les informations suivantes sont portées à la connaissance des utilisateurs du site Outilrapide.fr.
      </p>

      {/* --- Section 1: Éditeur --- */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3 border-b pb-1">
          1. Identité de l'Éditeur du Site
        </h2>
        <div className="space-y-2">
          <p><strong>Nom et Prénom :</strong> HULIN STEVEN (Entrepreneur Individuel)</p>
          <p><strong>Adresse de l'Éditeur :</strong> 2 rue de la seille, 54320, MAXEVILLE</p>
          <p><strong>Activité :</strong> Fourniture d'outils simples en ligne.</p>
          <p><strong>Contact (E-mail) :</strong> hulin.agency@hotmail.com</p>
        </div>
      </section>

      {/* --- Section 2: Directeur de la Publication --- */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3 border-b pb-1">
          2. Directeur de la Publication
        </h2>
        <p>Le Directeur de la publication du site Outilrapide.fr est :</p>
        <p className="mt-2"><strong>Nom et Prénom :</strong> HULIN STEVEN</p>
      </section>

      {/* --- Section 3: Hébergement --- */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3 border-b pb-1">
          3. Hébergement du Site
        </h2>
        <p>L'hébergement du site est assuré par la société :</p>
        <div className="mt-2 space-y-2">
          <p><strong>Hébergeur :</strong> Hostinger International Ltd.</p>
          <p><strong>Raison Sociale :</strong> Hostinger International Ltd.</p>
          <p><strong>Adresse :</strong> 61 Lordou Vironos Street, 6023 Larnaca, Chypre</p>
          <p><strong>Contact :</strong> Le contact s'effectue généralement via les formulaires de support de l'hébergeur.</p>
        </div>
      </section>

      {/* --- Section 4: Propriété Intellectuelle --- */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3 border-b pb-1">
          4. Propriété Intellectuelle
        </h2>
        <p>
          L'intégralité du site Outilrapide.fr (structure, textes, graphismes, images, outils, etc.) est la propriété exclusive de HULIN STEVEN, sauf mention contraire.
        </p>
        <p className="mt-2">
          Toute représentation, reproduction, adaptation ou exploitation totale ou partielle des contenus, par quelque procédé que ce soit, sans l'autorisation préalable et écrite de HULIN STEVEN est strictement interdite et serait constitutive d'une contrefaçon sanctionnée par le Code de la Propriété Intellectuelle.
        </p>
      </section>

      {/* --- Section 5: Données Personnelles (Point SEO & Légal Critique) --- */}
      <section className="mb-8 p-4 bg-yellow-50 border-l-4 border-yellow-400">
        <h2 className="text-xl font-semibold mb-3 text-yellow-800">
          5. Données Personnelles (Politique de Confidentialité)
        </h2>
        <p className="mb-3">
          Conformément au RGPD, l'utilisateur est informé que ses données personnelles peuvent être collectées et traitées. Le site Outilrapide.fr utilise des outils de mesure d'audience, des cookies et affiche de la publicité, ce qui implique la collecte d'informations et le traitement de données personnelles.
        </p>
        <blockquote className="italic border-l-2 pl-3 ml-2 text-gray-700">
          **Politique de Confidentialité et Cookies :** L'Éditeur du site invite l'utilisateur à consulter la page dédiée à la <a href="/politique-de-confidentialite" className="text-blue-600 hover:underline font-medium">[Politique de Confidentialité et Gestion des Cookies]</a> pour obtenir toutes les informations sur :
          <ul className="list-disc ml-6 mt-2 text-sm">
            <li>Le responsable du traitement des données.</li>
            <li>Les finalités et la base légale du traitement.</li>
            <li>Les destinataires des données (notamment les régies publicitaires).</li>
            <li>Les droits des utilisateurs (accès, rectification, opposition, effacement).</li>
          </ul>
        </blockquote>
      </section>

      {/* --- Section 6: Limitation de Responsabilité --- */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3 border-b pb-1">
          6. Limitation de Responsabilité
        </h2>
        <ul className="list-disc ml-5 space-y-2">
          <li>Le site Outilrapide.fr s'efforce d'assurer au mieux l'exactitude et la mise à jour des informations diffusées.</li>
          <li>Les outils et informations proposés sont mis à disposition gratuitement à titre indicatif et ne sauraient engager la responsabilité de l'Éditeur.</li>
          <li>L'utilisateur est seul responsable de l'utilisation qu'il fait des outils et informations mis à sa disposition.</li>
        </ul>
      </section>

      {/* --- Section 7: Droit Applicable --- */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3 border-b pb-1">
          7. Droit Applicable et Attribution de Juridiction
        </h2>
        <p>
          Le présent site est régi par le droit français. Tout litige en relation avec l'utilisation du site Outilrapide.fr est soumis au droit français et sera porté devant les tribunaux compétents.
        </p>
      </section>
      
    </main>
  );
};

export default MentionsLegalesPage;