import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    if (!data.nom || !data.prenom || !data.email || !data.motif || !data.message) {
      return NextResponse.json({ message: 'Tous les champs sont requis.' }, { status: 400 });
    }

    const { error } = await supabase
      .from('tickets')
      .insert([
        {
          nom: data.nom,
          prenom: data.prenom,
          email: data.email,
          motif: data.motif,
          message: data.message,
        },
      ]);

    if (error) {
      console.error('Erreur Supabase lors de la création du ticket:', error);
      return NextResponse.json({ message: 'Erreur base de données.' }, { status: 500 });
    }

    return NextResponse.json({ message: 'Ticket créé avec succès.' }, { status: 201 });

  } catch (error) {
    console.error('Erreur interne du serveur:', error);
    return NextResponse.json({ message: 'Erreur serveur.' }, { status: 500 });
  }
}
