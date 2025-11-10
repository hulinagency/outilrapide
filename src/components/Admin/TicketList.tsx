'use client';

import React, { useEffect, useState, useCallback } from 'react';
import type { Ticket } from '@/lib/supabase';

const ADMIN_API_KEY = process.env.NEXT_PUBLIC_ADMIN_API_KEY;

const statusStyles: Record<string, string> = {
  Nouveau: 'bg-blue-100 text-blue-800',
  'En Cours': 'bg-yellow-100 text-yellow-800',
  Résolu: 'bg-green-100 text-green-800',
  Fermé: 'bg-gray-100 text-gray-800',
};

export default function TicketList() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTickets = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/admin/tickets', {
        headers: { Authorization: `Bearer ${ADMIN_API_KEY}` },
      });

      if (!response.ok) throw new Error('Erreur de récupération des tickets.');
      const data = await response.json();
      setTickets(data.tickets || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const handleUpdate = async (id: number, statut: string) => {
    await fetch('/api/admin/tickets', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${ADMIN_API_KEY}`,
      },
      body: JSON.stringify({ id, statut }),
    });
    fetchTickets();
  };

  const handleDelete = async (id: number) => {
    await fetch('/api/admin/tickets', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${ADMIN_API_KEY}`,
      },
      body: JSON.stringify({ id }),
    });
    fetchTickets();
  };

  if (loading) return <p className="text-center">Chargement...</p>;
  if (error) return <p className="text-center text-red-600">{error}</p>;

  return (
    <div className="bg-white p-6 rounded-lg shadow-2xl">
      <div className="flex justify-between items-center mb-6 border-b pb-3">
        <h2 className="text-2xl font-semibold">Liste des Tickets ({tickets.length})</h2>
        <button onClick={fetchTickets} className="py-2 px-4 bg-gray-200 rounded-lg text-sm hover:bg-gray-300">
          Actualiser
        </button>
      </div>

      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">Auteur</th>
            <th className="px-4 py-2">Motif</th>
            <th className="px-4 py-2">Statut</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((t) => (
            <tr key={t.id} className="border-b">
              <td className="px-4 py-2 text-sm">#{t.id}</td>
              <td className="px-4 py-2 text-sm">{t.prenom} {t.nom}</td>
              <td className="px-4 py-2 text-sm">{t.motif}</td>
              <td className="px-4 py-2 text-sm">
                <select
                  value={t.statut}
                  onChange={(e) => handleUpdate(t.id, e.target.value)}
                  className="border rounded p-1"
                >
                  <option value="Nouveau">Nouveau</option>
                  <option value="En Cours">En Cours</option>
                  <option value="Résolu">Résolu</option>
                  <option value="Fermé">Fermé</option>
                </select>
              </td>
              <td className="px-4 py-2 text-sm">
                <button onClick={() => handleDelete(t.id)} className="text-red-600 hover:underline">
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
