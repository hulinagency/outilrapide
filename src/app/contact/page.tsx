// app/contact/page.tsx
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

const ContactPage: React.FC = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    motif: 'question-generale',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); // Clear error on change
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError('');

    try {
      // 🚨 Envoi des données vers la Route API Next.js
      const response = await fetch('/api/tickets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Échec de l\'envoi du ticket.');
      }

      setSuccess(true);
      setLoading(false);
      // Redirection optionnelle après 3 secondes
      setTimeout(() => {
        router.push('/');
      }, 3000);

    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (success) {
    return (
      <main className="container mx-auto p-4 max-w-xl text-center">
        <h1 className="text-4xl font-bold text-green-600 mb-4">Message Envoyé !</h1>
        <p className="text-lg text-gray-700">Votre ticket a été créé avec succès. Nous vous répondrons dans les plus brefs délais.</p>
        <p className="mt-8 text-sm text-gray-500">Redirection vers la page d'accueil...</p>
      </main>
    );
  }

  return (
    <main className="container mx-auto p-4 max-w-3xl">
      <h1 className="text-3xl font-bold mb-6 text-center">Contactez Outilrapide.fr</h1>
      
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          
          {/* Nom */}
          <div>
            <label htmlFor="nom" className="block text-sm font-medium text-gray-700">Nom</label>
            <input type="text" id="nom" name="nom" value={formData.nom} onChange={handleChange} required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
          </div>
          
          {/* Prénom */}
          <div>
            <label htmlFor="prenom" className="block text-sm font-medium text-gray-700">Prénom</label>
            <input type="text" id="prenom" name="prenom" value={formData.prenom} onChange={handleChange} required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
          </div>

          {/* Email */}
          <div className="md:col-span-2">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Adresse Email</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
          </div>
        </div>

        {/* Motif */}
        <div className="mb-4">
          <label htmlFor="motif" className="block text-sm font-medium text-gray-700">Motif du Contact</label>
          <select id="motif" name="motif" value={formData.motif} onChange={handleChange} required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 appearance-none">
            <option value="question-generale">Question Générale</option>
            <option value="signalement-bug">Signalement de Bug</option>
            <option value="suggestion-outil">Suggestion d'Outil</option>
            <option value="partenariat">Partenariat / Affiliation</option>
          </select>
        </div>

        {/* Message */}
        <div className="mb-6">
          <label htmlFor="message" className="block text-sm font-medium text-gray-700">Votre Message</label>
          <textarea id="message" name="message" rows={5} value={formData.message} onChange={handleChange} required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 resize-none" />
        </div>

        {error && <p className="text-red-500 mb-4">{error}</p>}

        {/* Bouton Envoyer */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white transition-colors 
            ${loading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'}`}
        >
          {loading ? 'Envoi en cours...' : 'Envoyer'}
        </button>
      </form>
    </main>
  );
};

export default ContactPage;