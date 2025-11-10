// src/components/NetSalaryCalculator.tsx
"use client";

import { useState, useMemo, ChangeEvent } from 'react';
// CORRECTION ICI : Ajout de Calculator
import { Briefcase, User, RefreshCw, Minus, Plus, Calculator } from 'lucide-react';

// Taux de conversion Brut -> Net (approximatif)
const CONVERSION_RATES: { [key: string]: number } = {
  private_non_cadre: 0.77, // Retenue d'environ 23%
  private_cadre: 0.75, // Retenue d'environ 25%
  public: 0.85, // Retenue d'environ 15%
};

// Interface pour les données du formulaire
interface SalaryInputs {
  brut: number | null;
  net: number | null;
  status: 'private_non_cadre' | 'private_cadre' | 'public';
}

const NetSalaryCalculator = () => {
  const [inputs, setInputs] = useState<SalaryInputs>({
    brut: null,
    net: null,
    status: 'private_non_cadre', // Défaut: Secteur Privé Non-Cadre
  });

  const parseValue = (value: string): number | null => {
    const num = parseFloat(value.replace(',', '.'));
    return isNaN(num) || num < 0 ? null : num;
  };

  // -----------------------------------------------------------------
  // LOGIQUE DE CALCUL
  // -----------------------------------------------------------------
  const results = useMemo(() => {
    const { brut, net, status } = inputs;
    const rate = CONVERSION_RATES[status];
    
    let resultBrut = brut;
    let resultNet = net;

    // Calcul à partir du Brut
    if (resultBrut !== null) {
      resultNet = parseFloat((resultBrut * rate).toFixed(2));
    } 
    // Calcul à partir du Net (si Brut est vide)
    else if (resultNet !== null) {
      resultBrut = parseFloat((resultNet / rate).toFixed(2));
    }
    
    // Le Net Imposable est souvent proche du Brut pour l'estimation rapide
    // Nous utilisons une formule simple : Net + 6.8% (Contribution sociale généralisée)
    const netImposable = resultNet !== null 
        ? parseFloat((resultNet / 0.936).toFixed(2)) // Environ 6.8% de plus que le net
        : null;

    return {
      brut: resultBrut !== null ? resultBrut.toFixed(2) : null,
      net: resultNet !== null ? resultNet.toFixed(2) : null,
      netImposable: netImposable !== null ? netImposable.toFixed(2) : null,
      rateDisplay: (100 - (rate * 100)).toFixed(1), // Afficher le pourcentage de cotisation
    };

  }, [inputs]); // Recalculé uniquement si inputs change


  // -----------------------------------------------------------------
  // GESTION DES CHANGEMENTS DANS LE FORMULAIRE
  // -----------------------------------------------------------------
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const parsedValue = parseValue(value);

    // Si l'utilisateur tape une valeur dans Brut, on efface le Net (et inversement)
    if (name === 'brut') {
      setInputs(prev => ({ ...prev, brut: parsedValue, net: null }));
    } else if (name === 'net') {
      setInputs(prev => ({ ...prev, net: parsedValue, brut: null }));
    }
  };

  const handleStatusChange = (status: SalaryInputs['status']) => {
    setInputs(prev => ({ ...prev, status }));
  };

  const reset = () => {
    setInputs({ brut: null, net: null, status: 'private_non_cadre' });
  };
  
  // -----------------------------------------------------------------
  // Rendu
  // -----------------------------------------------------------------

  return (
    <div className="space-y-8">
      
      {/* Sélecteur de Statut */}
      <div className="text-center">
        <label className="block text-sm font-medium text-gray-700 mb-2">Votre Statut</label>
        <div className="flex justify-center flex-wrap gap-2">
          {Object.keys(CONVERSION_RATES).map((statusKey) => {
            const status = statusKey as SalaryInputs['status'];
            const label = status === 'private_non_cadre' ? 'Privé (Non-Cadre)' : 
                          status === 'private_cadre' ? 'Privé (Cadre)' : 'Fonction Publique';
            const Icon = status === 'public' ? User : Briefcase;
            
            return (
              <button
                key={status}
                onClick={() => handleStatusChange(status)}
                className={`py-2 px-4 rounded-lg font-semibold transition-all duration-200 text-sm md:text-base flex items-center gap-2 
                  ${inputs.status === status
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            );
          })}
        </div>
      </div>
      
      {/* Champs d'entrée Brut et Net */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Champ Brut */}
        <div>
          <label htmlFor="brut" className="block text-lg font-medium text-gray-700 mb-2">
            Salaire Brut Mensuel
          </label>
          <InputField name="brut" value={inputs.brut} onChange={handleChange} />
        </div>
        
        {/* Champ Net */}
        <div>
          <label htmlFor="net" className="block text-lg font-medium text-gray-700 mb-2">
            Salaire Net Estimé
          </label>
          <InputField name="net" value={inputs.net} onChange={handleChange} />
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
      {/* RÉSULTATS (Clairs et Aérés) */}
      {/* ------------------------------------------------------- */}
      <div className="mt-8 pt-6 border-t border-gray-200 space-y-4">
        
        {/* Montant Brut calculé */}
        <ResultItem 
          icon={Calculator} 
          title="Montant Brut calculé" 
          value={results.brut} 
          color="text-red-600"
          isMain={true}
        />
        {/* Montant Net estimé */}
        <ResultItem 
          icon={Calculator} 
          title="Montant Net estimé" 
          value={results.net} 
          color="text-green-600"
          isMain={true}
        />

        {/* Détails secondaires */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ResultItem 
                icon={Minus} 
                title={`Cotisations (env. ${results.rateDisplay}%)`} 
                value={results.brut && results.net ? (parseFloat(results.brut) - parseFloat(results.net)).toFixed(2) : null}
                color="text-orange-600"
            />
             <ResultItem 
                icon={Plus} 
                title="Base Net Imposable" 
                value={results.netImposable} 
                color="text-purple-600"
            />
        </div>
        
      </div>
    </div>
  );
};


// Composant réutilisable pour les champs d'entrée
const InputField = ({ name, value, onChange }: { name: string, value: number | null, onChange: (e: ChangeEvent<HTMLInputElement>) => void }) => (
    <div className="relative rounded-lg shadow-sm">
        <input
            type="text"
            name={name}
            id={name}
            value={value !== null ? value.toString() : ''}
            onChange={onChange}
            placeholder="0.00"
            className="block w-full rounded-lg border-gray-300 p-3 text-2xl pr-12 focus:border-blue-500 focus:ring-blue-500"
        />
        <div className="absolute inset-y-0 right-0 flex items-center pr-3">
            <span className="text-gray-500 sm:text-lg">€</span>
        </div>
    </div>
);


// Composant pour l'affichage des résultats
interface ResultItemProps {
    icon: React.ElementType;
    title: string;
    value: string | null;
    color: string;
    isMain?: boolean;
}

const ResultItem: React.FC<ResultItemProps> = ({ icon: Icon, title, value, color, isMain = false }) => (
    <div className={`flex items-center justify-between p-4 rounded-lg shadow-md border 
        ${isMain ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'}`}>
        <div className="flex items-center gap-3">
            <Icon className={`h-6 w-6 ${isMain ? 'text-blue-600' : color}`} />
            <span className={`text-base font-medium ${isMain ? 'text-blue-800' : 'text-gray-800'}`}>{title}</span>
        </div>
        <div className="text-right">
            <span className={`text-xl md:text-2xl font-bold ${isMain ? 'text-blue-900' : 'text-gray-900'}`}>
                {value !== null ? `${value} €` : '--'}
            </span>
        </div>
    </div>
);

export default NetSalaryCalculator;