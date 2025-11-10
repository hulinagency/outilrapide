import { createClient } from '@supabase/supabase-js';

// 🔑 Initialisation du client Supabase
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ✅ Interface TypeScript pour un ticket
export interface Ticket {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  motif: string;
  message: string;
  statut: 'Nouveau' | 'En Cours' | 'Résolu' | 'Fermé';
  created_at: string;
}
