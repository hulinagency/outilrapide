'use client';
import React, { useState } from 'react';
import TicketList from '@/components/Admin/TicketList';

const ADMIN_PASSWORD = 'admin54';

export default function AdminBoardPage() {
  const [password, setPassword] = useState('');
  const [isAuth, setIsAuth] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) setIsAuth(true);
    else {
      setError('Mot de passe incorrect.');
      setPassword('');
    }
  };

  if (!isAuth)
    return (
      <main className="flex items-center justify-center min-h-screen bg-gray-100">
        <form onSubmit={handleLogin} className="bg-white p-6 rounded shadow w-80 space-y-4">
          <h1 className="text-xl font-bold text-center">Panel Admin</h1>
          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-2 rounded"
          />
          {error && <p className="text-red-600 text-center">{error}</p>}
          <button className="w-full bg-blue-600 text-white py-2 rounded">Se connecter</button>
        </form>
      </main>
    );

  return (
    <main className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">AdminBoard - Tickets</h1>
      <TicketList />
    </main>
  );
}
