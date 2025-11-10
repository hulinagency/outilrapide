// src/components/Header.tsx
import Link from 'next/link';
import { Zap } from 'lucide-react'; // L'icône "éclair"

const Header = () => {
  return (
    <header className="bg-white shadow-md w-full">
      <nav className="container mx-auto flex items-center justify-between p-6">
        
        {/* Logo et Nom du Site */}
        <Link href="/" className="flex items-center gap-2" aria-label="Retour à l'accueil OutilRapide.fr">
          <Zap className="h-8 w-8 text-blue-600" />
          <span className="text-2xl font-bold text-gray-900">
            OutilRapide.fr
          </span>
        </Link>

        {/* Nous pourrons ajouter des liens de navigation ici plus tard 
          (ex: "Tous les outils", "Contact")
        */}

      </nav>
    </header>
  );
};

export default Header;