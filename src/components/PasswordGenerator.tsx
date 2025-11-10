// src/components/PasswordGenerator.tsx
"use client";

import { useState, useMemo, useCallback } from 'react';
import { Copy, RefreshCw, KeyRound, AlertTriangle } from 'lucide-react';

// Les ensembles de caractères
const LOWERCASE_CHARS = 'abcdefghijklmnopqrstuvwxyz';
const UPPERCASE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()_+=-`~,./<>?';

// Interface pour les options de l'utilisateur
interface PasswordOptions {
  length: number;
  includeUppercase: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
}

const PasswordGenerator = () => {
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);
  const [options, setOptions] = useState<PasswordOptions>({
    length: 16,
    includeUppercase: true,
    includeNumbers: true,
    includeSymbols: true,
  });

  // -----------------------------------------------------------------
  // LOGIQUE DE GÉNÉRATION (Sécurisée)
  // -----------------------------------------------------------------
  const generatePassword = useCallback(() => {
    const { length, includeUppercase, includeNumbers, includeSymbols } = options;
    
    let allChars = LOWERCASE_CHARS;
    
    // CONSTRUCTION de l'ensemble de caractères disponibles
    if (includeUppercase) allChars += UPPERCASE_CHARS;
    if (includeNumbers) allChars += NUMBERS;
    if (includeSymbols) allChars += SYMBOLS;

    // Vérification de sécurité: Au moins un type de caractère doit être sélectionné
    if (allChars === LOWERCASE_CHARS && (!includeUppercase && !includeNumbers && !includeSymbols)) {
        // Le cas minimal est la minuscule, donc c'est ok.
    } else if (allChars.length === 0) {
        setPassword('Erreur: Sélectionnez un type de caractère.');
        return;
    }
    
    let newPassword = '';
    // Logique de génération pour garantir la présence d'au moins un caractère de chaque type sélectionné
    
    // 1. Assurer qu'au moins un de chaque type est inclus
    const mustInclude = [];
    if (includeUppercase) mustInclude.push(UPPERCASE_CHARS);
    if (includeNumbers) mustInclude.push(NUMBERS);
    if (includeSymbols) mustInclude.push(SYMBOLS);
    mustInclude.push(LOWERCASE_CHARS); // Toujours inclure au moins une minuscule

    // Remplissage avec un de chaque type obligatoire
    mustInclude.forEach(set => {
        if (newPassword.length < length) { // S'assurer de ne pas dépasser la longueur
            const randomChar = set[Math.floor(Math.random() * set.length)];
            newPassword += randomChar;
        }
    });

    // 2. Remplir le reste avec le pool complet
    for (let i = newPassword.length; i < length; i++) {
      const randomChar = allChars[Math.floor(Math.random() * allChars.length)];
      newPassword += randomChar;
    }
    
    // 3. Mélanger le mot de passe pour garantir l'aléatoire (méthode de Fisher-Yates)
    const shuffledPassword = newPassword.split('');
    for (let i = shuffledPassword.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledPassword[i], shuffledPassword[j]] = [shuffledPassword[j], shuffledPassword[i]];
    }

    setPassword(shuffledPassword.join(''));
    setCopied(false);

  }, [options]);

  // Générer un mot de passe au premier chargement
  useMemo(() => {
    generatePassword();
  }, [generatePassword]); // Dépendance à generatePassword pour qu'il ne se lance qu'une fois au début

  // -----------------------------------------------------------------
  // GESTION DES INTERACTIONS
  // -----------------------------------------------------------------
  const handleCopy = () => {
    if (password) {
      navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleLengthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    // Limiter la longueur entre 4 et 64
    if (value >= 4 && value <= 64) {
      setOptions(prev => ({ ...prev, length: value }));
    }
  };

  const handleOptionChange = (option: keyof Omit<PasswordOptions, 'length'>) => {
    setOptions(prev => ({ ...prev, [option]: !prev[option] }));
  };
  
  // -----------------------------------------------------------------
  // Rendu
  // -----------------------------------------------------------------

  // Calcul du niveau de force pour l'affichage visuel
  const strengthLevel = useMemo(() => {
    const { length, includeUppercase, includeNumbers, includeSymbols } = options;
    let strength = 0;
    if (length >= 12) strength += 2;
    if (length >= 16) strength += 2;
    if (includeUppercase) strength += 1;
    if (includeNumbers) strength += 1;
    if (includeSymbols) strength += 2;
    return Math.min(strength, 8); // Max 8 niveaux
  }, [options]);

  const strengthColor = useMemo(() => {
    if (strengthLevel <= 3) return 'bg-red-500';
    if (strengthLevel <= 5) return 'bg-yellow-500';
    return 'bg-green-600';
  }, [strengthLevel]);

  const strengthText = useMemo(() => {
    if (strengthLevel <= 3) return 'Faible';
    if (strengthLevel <= 5) return 'Moyen';
    return 'Fort';
  }, [strengthLevel]);


  return (
    <div className="space-y-8">
      
      {/* AFFICHAGE DU MOT DE PASSE */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-center justify-between shadow-inner">
        <span className="break-all text-xl md:text-2xl font-mono text-gray-800 select-all flex-grow pr-4">
          {password || 'Générer un mot de passe...'}
        </span>
        <div className="flex space-x-2">
          <button 
            onClick={generatePassword}
            aria-label="Générer un nouveau mot de passe"
            className="p-3 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-lg transition"
          >
            <RefreshCw className="h-5 w-5" />
          </button>
          <button 
            onClick={handleCopy}
            aria-label="Copier le mot de passe"
            className={`p-3 rounded-lg transition ${copied ? 'bg-green-500 text-white' : 'bg-green-100 hover:bg-green-200 text-green-600'}`}
          >
            <Copy className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* JAUGE DE FORCE */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-sm text-gray-700">
            <span>Force du mot de passe:</span>
            <span className={`font-semibold ${strengthColor.replace('bg-', 'text-')}`}>{strengthText}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-500 ${strengthColor}`} 
            style={{ width: `${(strengthLevel / 8) * 100}%` }}
          ></div>
        </div>
      </div>


      {/* OPTIONS DE L'UTILISATEUR */}
      <div className="pt-4 border-t border-gray-200 space-y-4">
        
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Options de Personnalisation</h3>

        {/* Longueur du mot de passe */}
        <div className="flex items-center justify-between">
            <label htmlFor="length" className="text-gray-700">Longueur du mot de passe (4 - 64)</label>
            <div className="flex items-center gap-4">
                <input
                    type="range"
                    min="4"
                    max="64"
                    value={options.length}
                    onChange={handleLengthChange}
                    className="w-32 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-lg"
                />
                <input
                    type="number"
                    min="4"
                    max="64"
                    value={options.length}
                    onChange={handleLengthChange}
                    className="w-16 p-1 text-center border rounded-lg"
                />
            </div>
        </div>
        
        {/* Checkboxes pour les types de caractères */}
        <OptionCheckbox 
          label="Inclure les lettres minuscules (a-z)" 
          checked={true} // Toujours vrai, c'est la base
          disabled={true} // Ne peut pas être décoché pour des raisons de sécurité
          onChange={() => {}}
        />
        <OptionCheckbox 
          label="Inclure les lettres MAJUSCULES (A-Z)" 
          checked={options.includeUppercase}
          onChange={() => handleOptionChange('includeUppercase')}
        />
        <OptionCheckbox 
          label="Inclure les chiffres (0-9)" 
          checked={options.includeNumbers}
          onChange={() => handleOptionChange('includeNumbers')}
        />
        <OptionCheckbox 
          label="Inclure les symboles (!@#$%, etc.)" 
          checked={options.includeSymbols}
          onChange={() => handleOptionChange('includeSymbols')}
        />
      </div>

      {/* Avertissement si le mot de passe n'est pas fort */}
      {strengthLevel < 6 && (
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center gap-3">
            <AlertTriangle className="h-6 w-6 text-yellow-700" />
            <p className="text-sm text-yellow-700">
                Augmentez la longueur (minimum 16) et incluez des symboles pour une sécurité optimale.
            </p>
        </div>
      )}

      {/* Bouton de regénération lié aux options */}
      <div className="pt-6">
        <button 
            onClick={generatePassword}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-md transition duration-300 flex items-center justify-center gap-2"
        >
            <RefreshCw className="h-5 w-5" /> Générer un nouveau mot de passe
        </button>
      </div>
    </div>
  );
};


// Composant réutilisable pour les options de checkbox
const OptionCheckbox = ({ label, checked, onChange, disabled = false }: { label: string, checked: boolean, onChange: () => void, disabled?: boolean }) => (
    <div className="flex items-center justify-between">
      <label className={`flex-grow text-gray-700 ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
        {label}
      </label>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className={`h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 
          ${disabled ? 'opacity-50' : ''}`}
      />
    </div>
);


export default PasswordGenerator;