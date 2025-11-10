'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';

// --- Fonctions utilitaires de Formatage ---

// MODIFICATION: Formate les millisecondes en MM:SS.ms (sans les heures)
const formatTime = (timeInMs: number): string => {
    const totalSeconds = Math.floor(timeInMs / 1000);
    const ms = Math.floor(timeInMs % 1000);
    
    // Si le temps dépasse 60 minutes, on continue à afficher les minutes.
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    // Utilisation de padStart pour un format MM:SS cohérent
    const m = String(minutes).padStart(2, '0');
    const s = String(seconds).padStart(2, '0');
    const msPadded = String(ms).padStart(3, '0').slice(0, 2); // 2 chiffres pour les centièmes (plus lisible)

    return `${m}:${s}.${msPadded}`;
};

// --- Composant Principal de l'Outil ---

const StopwatchTool: React.FC = () => {
    const [time, setTime] = useState(0); 
    const [isRunning, setIsRunning] = useState(false);
    const [laps, setLaps] = useState<number[]>([]); 

    const timerRef = useRef<number | null>(null);
    const startTimeRef = useRef<number>(0);
    const lastLapTimeRef = useRef<number>(0); 

    // --- LOGIQUE DU CHRONOMÈTRE ---

    useEffect(() => {
        if (isRunning) {
            startTimeRef.current = Date.now() - time;
            
            const updateTime = () => {
                const elapsed = Date.now() - startTimeRef.current;
                setTime(elapsed);
                timerRef.current = requestAnimationFrame(updateTime);
            };

            timerRef.current = requestAnimationFrame(updateTime);

        } else {
            if (timerRef.current !== null) {
                cancelAnimationFrame(timerRef.current);
                timerRef.current = null;
            }
        }

        return () => {
            if (timerRef.current !== null) {
                cancelAnimationFrame(timerRef.current);
            }
        };
    }, [isRunning, time]); 

    // --- ACTIONS (Non modifiées) ---

    const handleStartStop = () => {
        setIsRunning(!isRunning);
    };

    const handleReset = () => {
        if (timerRef.current !== null) {
            cancelAnimationFrame(timerRef.current);
            timerRef.current = null;
        }
        setIsRunning(false);
        setTime(0);
        setLaps([]);
        lastLapTimeRef.current = 0;
    };

    const handleLap = () => {
        if (!isRunning) return;

        const currentLapTime = time - lastLapTimeRef.current;
        setLaps(prevLaps => [{ time: time, duration: currentLapTime }, ...prevLaps] as any);
        lastLapTimeRef.current = time;
    };

    // Formatter le temps actuel pour l'affichage principal
    const formattedDisplayTime = useMemo(() => formatTime(time), [time]);

    return (
        <div className="stopwatch-container w-full bg-white p-8 rounded-2xl shadow-2xl border border-gray-100">
            
            {/* AFFICHAGE DU TEMPS PRINCIPAL (Taille ajustée conservée) */}
            <div className="text-center mb-8 overflow-hidden">
                <p 
                    // Taille responsive pour éviter le débordement
                    className="text-6xl md:text-8xl lg:text-9xl font-mono font-extrabold text-blue-700 tracking-tighter 
                               w-full overflow-hidden whitespace-nowrap min-w-0" 
                    style={{ lineHeight: 1 }}
                >
                    {formattedDisplayTime}
                </p>
            </div>

            {/* CONTRÔLES (Non modifiés) */}
            <div className="flex justify-center space-x-4 mb-10">
                <button
                    onClick={handleReset}
                    disabled={isRunning}
                    className={`px-4 md:px-8 py-3 md:py-4 font-bold text-base md:text-lg rounded-full shadow-lg transition-colors 
                                ${isRunning ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-red-500 hover:bg-red-600 text-white'}`}
                >
                    Réinitialiser
                </button>
                <button
                    onClick={handleLap}
                    disabled={!isRunning || time === 0}
                    className={`px-4 md:px-8 py-3 md:py-4 font-bold text-base md:text-lg rounded-full shadow-lg transition-colors 
                                ${!isRunning || time === 0 ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-yellow-500 hover:bg-yellow-600 text-white'}`}
                >
                    Tour ({laps.length + 1})
                </button>
                <button
                    onClick={handleStartStop}
                    className={`px-6 md:px-12 py-3 md:py-4 font-bold text-base md:text-lg rounded-full shadow-lg transition-colors 
                                ${isRunning ? 'bg-orange-500 hover:bg-orange-600 text-white' : 'bg-green-600 hover:bg-green-700 text-white'}`}
                >
                    {isRunning ? 'Stop' : 'Démarrer'}
                </button>
            </div>

            {/* AFFICHAGE DES TOURS (Non modifié) */}
            <div className="laps-area mt-8 max-h-80 overflow-y-auto border-t pt-4">
                <h3 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2">
                    Historique des Tours ({laps.length})
                </h3>
                {laps.length === 0 && (
                    <p className="text-gray-500 italic text-center py-4">
                        Lancez le chronomètre et cliquez sur "Tour" pour enregistrer les temps.
                    </p>
                )}
                
                {laps.map((lap: any, index) => {
                    const lapNumber = laps.length - index; 
                    const duration = formatTime(lap.duration);
                    
                    return (
                        <div 
                            key={lap.time} 
                            className="flex justify-between items-center py-3 border-b border-gray-100 last:border-b-0 px-2 
                                       hover:bg-blue-50 transition-colors rounded-md text-sm md:text-base"
                        >
                            <span className="font-semibold text-gray-600 w-1/4">Tour {lapNumber}</span>
                            <span className="font-bold text-red-600 w-1/4 text-right">+{duration}</span>
                            <span className="font-bold text-blue-700 w-1/2 text-right">{formatTime(lap.time)}</span>
                        </div>
                    );
                })}
            </div>
            
        </div>
    );
};

export default StopwatchTool;