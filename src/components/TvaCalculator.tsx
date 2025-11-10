// src/components/TvaCalculator.tsx
"use client";

import { useState, useMemo, ChangeEvent } from 'react';
import { Minus, Plus, Percent, Zap } from 'lucide-react';

// Liste des taux de TVA français
const TVA_RATES = [20, 10, 5.5, 2.1];

// Interface pour les données du formulaire
interface TvaInputs {
  ht: number | null;
  ttc: number | null;
  rate: number;
}

const TvaCalculator = () => {
  const [inputs, setInputs] = useState<TvaInputs>({
    ht: null,
    ttc: null,
    rate: 20, // Taux par défaut à 20%
  });

  // Fonction utilitaire pour s'assurer que l'entrée est un nombre valide
  const parseValue = (value: string): number | null => {
    const num = parseFloat(value.replace(',', '.'));
    return isNaN(num) || num < 0 ? null : num;
  };

  // -----------------------------------------------------------------
  // LOGIQUE DE CALCUL
  // -----------------------------------------------------------------
  const results = useMemo(() => {
    const { ht, ttc, rate } = inputs;
    const tvaFactor = 1 + rate / 100;
    
    let resultHt = ht;
    let resultTtc = ttc;
    let tvaAmount = 0;

    // Calcul à partir du HT
    if (resultHt !== null) {
      resultTtc = parseFloat((resultHt * tvaFactor).toFixed(2));
      tvaAmount = parseFloat((resultTtc - resultHt).toFixed(2));
    } 
    // Calcul à partir du TTC (si HT est vide)
    else if (resultTtc !== null) {
      resultHt = parseFloat((resultTtc / tvaFactor).toFixed(2));
      tvaAmount = parseFloat((resultTtc - resultHt).toFixed(2));
    }
    
    // Si les deux sont vides, ou si on a des résultats, mettre à jour le TTC et le HT
    return {
      ht: resultHt !== null ? resultHt.toFixed(2) : null,
      ttc: resultTtc !== null ? resultTtc.toFixed(2) : null,
      tvaAmount: tvaAmount.toFixed(2),
    };

  }, [inputs]); // Recalculé uniquement si inputs change


  // -----------------------------------------------------------------
  // GESTION DES CHANGEMENTS DANS LE FORMULAIRE
  // -----------------------------------------------------------------
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const parsedValue = parseValue(value);

    // Si l'utilisateur tape une valeur dans HT, on efface le TTC (et inversement)
    if (name === 'ht') {
      setInputs(prev => ({ ...prev, ht: parsedValue, ttc: null }));
    } else if (name === 'ttc') {
      setInputs(prev => ({ ...prev, ttc: parsedValue, ht: null }));
    }
  };

  const handleRateChange = (rate: number) => {
    setInputs(prev => ({ ...prev, rate }));
  };

  const reset = () => {
    setInputs({ ht: null, ttc: null, rate: 20 });
  };
  
  // -----------------------------------------------------------------
  // Rendu
  // -----------------------------------------------------------------

  return (
    <div className="space-y-8">
      
      {/* Sélecteur de Taux de TVA */}
      <div className="text-center">
        <label className="block text-sm font-medium text-gray-700 mb-2">Taux de TVA (€)</label>
        <div className="flex justify-center flex-wrap gap-2">
          {TVA_RATES.map((rate) => (
            <button
              key={rate}
              onClick={() => handleRateChange(rate)}
              className={`py-2 px-4 rounded-lg font-semibold transition-all duration-200 text-sm md:text-base 
                ${inputs.rate === rate
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              {rate}%
            </button>
          ))}
        </div>
      </div>
      
      {/* Champs d'entrée HT et TTC */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Champ HT */}
        <div>
          <label htmlFor="ht" className="block text-lg font-medium text-gray-700 mb-2">
            Montant Hors Taxes (HT)
          </label>
          <div className="relative rounded-lg shadow-sm">
            <input
              type="text"
              name="ht"
              id="ht"
              value={inputs.ht !== null ? inputs.ht.toString() : ''}
              onChange={handleChange}
              placeholder="0.00"
              className="block w-full rounded-lg border-gray-300 p-3 text-2xl pr-12 focus:border-blue-500 focus:ring-blue-500"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3">
              <span className="text-gray-500 sm:text-lg">€</span>
            </div>
          </div>
        </div>
        
        {/* Champ TTC */}
        <div>
          <label htmlFor="ttc" className="block text-lg font-medium text-gray-700 mb-2">
            Montant Toutes Taxes Comprises (TTC)
          </label>
          <div className="relative rounded-lg shadow-sm">
            <input
              type="text"
              name="ttc"
              id="ttc"
              value={inputs.ttc !== null ? inputs.ttc.toString() : ''}
              onChange={handleChange}
              placeholder="0.00"
              className="block w-full rounded-lg border-gray-300 p-3 text-2xl pr-12 focus:border-blue-500 focus:ring-blue-500"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3">
              <span className="text-gray-500 sm:text-lg">€</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bouton de Réinitialisation */}
      <div className="text-center pt-4">
        <button
            onClick={reset}
            className="text-sm text-gray-500 hover:text-gray-700 hover:underline transition duration-200"
        >
            Réinitialiser les montants
        </button>
      </div>

      {/* ------------------------------------------------------- */}
      {/* RÉSULTATS (Toujours visibles, style pro) */}
      {/* ------------------------------------------------------- */}
      <div className="mt-8 pt-6 border-t border-gray-200 space-y-4">
        
        {/* Montant TVA */}
        <ResultItem 
          icon={Percent} 
          title="Montant de la TVA" 
          value={results.tvaAmount} 
          color="text-blue-600"
        />

        {/* Montant HT Calculé */}
        <ResultItem 
          icon={Minus} 
          title="Montant HT calculé" 
          value={results.ht} 
          color="text-red-600"
        />

        {/* Montant TTC Calculé */}
        <ResultItem 
          icon={Plus} 
          title="Montant TTC calculé" 
          value={results.ttc} 
          color="text-green-600"
        />
        
      </div>
    </div>
  );
};

// Composant pour l'affichage des résultats (Ultra clean)
interface ResultItemProps {
    icon: React.ElementType;
    title: string;
    value: string | null;
    color: string;
}

const ResultItem: React.FC<ResultItemProps> = ({ icon: Icon, title, value, color }) => (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center gap-3">
            <Icon className={`h-6 w-6 ${color}`} />
            <span className="text-base md:text-lg font-medium text-gray-800">{title}</span>
        </div>
        <div className="text-right">
            <span className="text-xl md:text-2xl font-bold text-gray-900">
                {value !== null ? `${value} €` : '--'}
            </span>
        </div>
    </div>
);

export default TvaCalculator;