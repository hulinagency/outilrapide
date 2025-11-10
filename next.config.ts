import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Autoriser les connexions depuis ton IP locale en mode dev
  // (utile si tu testes sur ton téléphone, tablette, etc.)
  allowedDevOrigins: [
    "http://localhost:3000",
    "http://172.20.10.4:3000", // ton IP locale actuelle
  ],
};

export default nextConfig;
