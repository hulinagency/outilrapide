// src/components/Footer.tsx
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 border-t border-gray-700">
      <div className="container mx-auto p-8 text-center">
        <p className="mb-4">
          © {new Date().getFullYear()} OutilRapide.fr - Tous droits réservés.
        </p>
        <nav className="flex justify-center gap-6">
          <Link href="/contact" className="hover:text-white hover:underline">
            Contact
          </Link>
          <Link href="/mentions-legales" className="hover:text-white hover:underline">
            Mentions Légales
          </Link>
          <Link href="/plan-du-site" className="hover:text-white hover:underline">
            Plan du site
          </Link>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;