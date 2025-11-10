import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// Clé API secrète
const ADMIN_API_KEY = process.env.ADMIN_API_KEY!;

// Vérifie si la requête est autorisée
function authenticate(request: Request) {
  const authHeader = request.headers.get('Authorization');
  return authHeader === `Bearer ${ADMIN_API_KEY}`;
}

// --- GET : lire tous les tickets ---
export async function GET(request: Request) {
  if (!authenticate(request)) {
    return NextResponse.json({ message: 'Accès non autorisé' }, { status: 401 });
  }

  const { data, error } = await supabase
    .from('tickets')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Erreur Supabase GET:', error);
    return NextResponse.json({ message: 'Erreur base de données' }, { status: 500 });
  }

  return NextResponse.json({ tickets: data }, { status: 200 });
}

// --- PUT : mettre à jour un ticket ---
export async function PUT(request: Request) {
  if (!authenticate(request)) {
    return NextResponse.json({ message: 'Accès non autorisé' }, { status: 401 });
  }

  const { id, statut } = await request.json();
  if (!id || !statut) {
    return NextResponse.json({ message: 'ID et statut requis' }, { status: 400 });
  }

  const { error } = await supabase
    .from('tickets')
    .update({ statut })
    .eq('id', id);

  if (error) {
    console.error('Erreur Supabase PUT:', error);
    return NextResponse.json({ message: 'Erreur de mise à jour' }, { status: 500 });
  }

  return NextResponse.json({ message: 'Statut mis à jour' }, { status: 200 });
}

// --- DELETE : supprimer un ticket ---
export async function DELETE(request: Request) {
  if (!authenticate(request)) {
    return NextResponse.json({ message: 'Accès non autorisé' }, { status: 401 });
  }

  const { id } = await request.json();
  if (!id) {
    return NextResponse.json({ message: 'ID requis' }, { status: 400 });
  }

  const { error } = await supabase.from('tickets').delete().eq('id', id);

  if (error) {
    console.error('Erreur Supabase DELETE:', error);
    return NextResponse.json({ message: 'Erreur de suppression' }, { status: 500 });
  }

  return NextResponse.json({ message: 'Ticket supprimé' }, { status: 200 });
}
