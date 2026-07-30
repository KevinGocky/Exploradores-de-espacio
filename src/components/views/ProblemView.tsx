import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { playSoundEffect, ROBO_IMAGE } from '../../data/mockData';
import { Sparkles, CheckCircle2, RefreshCw, HelpCircle, Star } from 'lucide-react';

interface ProblemViewProps {
  user: UserProfile;
  onRewardStars: (stars: number) => void;
  soundEnabled: boolean;
}

export const ProblemView: React.FC<ProblemViewProps> = ({
  onRewardStars,
  soundEnabled,
}) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Challenge: Balance the space crystals!
  // Left side has 2 blue crystals (value 3 each = 6). Right side has 1 yellow crystal (value 2) + ?
  // Missing crystal value needed is 4 (1 green crystal of value 4).
  const options = [
    { id: 0, name: 'Cristal Rojo (2)', value: 2, icon: '🔴' },
    { id: 1, name: 'Cristal Verde (4)', value: 4, icon: '🟢' },
    { id: 2, name: 'Cristal Púrpura (5)', value: 5, icon: '🟣' },
  ];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    if (soundEnabled) playSoundEffect('click');
    setSelectedOption(index);
  };

  const handleVerify = () => {
    if (selectedOption === null || isAnswered) return;
    const correct = options[selectedOption].value === 4;
    setIsAnswered(true);
    setIsCorrect(correct);

    if (correct) {
      if (soundEnabled) playSoundEffect('success');
      onRewardStars(5);
    } else {
      if (soundEnabled) playSoundEffect('error');
    }
  };

  const handleReset = () => {
    if (soundEnabled) playSoundEffect('click');
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCorrect(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="font-display-xl text-3xl md:text-4xl text-primary font-bold flex items-center gap-2">
            <HelpCircle className="w-8 h-8 text-secondary" /> Reto del Día: Balanza Espacial
          </h2>
          <p className="font-body-lg text-on-surface-variant font-medium">
            ¡Ayuda a equilibrar el peso de los cristales para que la nave despegue!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Interactive Scale Canvas */}
        <div className="lg:col-span-8 bg-surface-container-lowest rounded-3xl border-4 border-primary p-6 shadow-xl flex flex-col items-center justify-center min-h-[360px] relative overflow-hidden">
          <div className="text-center mb-6">
            <span className="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full font-bold text-xs uppercase tracking-wider">
              Acertijo de Carga Estelar
            </span>
            <h3 className="font-headline-lg text-xl md:text-2xl text-primary font-bold mt-2">
              ¿Qué cristal falta para equilibrar la balanza en 6 unidades?
            </h3>
          </div>

          {/* Scale Illustration */}
          <div className="w-full max-w-lg flex flex-col items-center">
            <div className="w-full flex justify-between items-end gap-4 px-4 mb-2">
              {/* Left Pan */}
              <div className="flex flex-col items-center bg-primary-fixed-dim p-4 rounded-2xl border-4 border-primary shadow-md w-36">
                <span className="text-xs font-bold text-primary mb-1">Lado Izquierdo = 6</span>
                <div className="flex gap-2">
                  <span className="text-3xl">💎</span>
                  <span className="text-3xl">💎</span>
                </div>
                <span className="text-[10px] text-on-surface-variant font-bold mt-1">
                  2 Cristales (3 + 3)
                </span>
              </div>

              {/* Center Fulcrum */}
              <div className="flex flex-col items-center">
                <div className="w-4 h-16 bg-primary rounded-t-full" />
                <div className="w-16 h-8 bg-secondary border-2 border-secondary-fixed rounded-b-xl" />
              </div>

              {/* Right Pan */}
              <div className="flex flex-col items-center bg-secondary-fixed-dim/30 p-4 rounded-2xl border-4 border-secondary shadow-md w-36">
                <span className="text-xs font-bold text-secondary mb-1">Lado Derecho = ?</span>
                <div className="flex gap-2 items-center">
                  <span className="text-3xl">💛</span>
                  {selectedOption !== null ? (
                    <span className="text-3xl animate-bounce">
                      {options[selectedOption].icon}
                    </span>
                  ) : (
                    <div className="w-8 h-8 border-2 border-dashed border-primary rounded-full flex items-center justify-center text-xs font-bold text-primary">
                      ?
                    </div>
                  )}
                </div>
                <span className="text-[10px] text-on-surface-variant font-bold mt-1">
                  1 Cristal (2) + ?
                </span>
              </div>
            </div>
            <div className="w-full h-3 bg-primary rounded-full shadow-inner" />
          </div>

          {/* Result Banner */}
          {isAnswered && (
            <div
              className={`mt-6 p-4 rounded-2xl border-4 w-full text-center animate-fade-in ${
                isCorrect
                  ? 'bg-green-100 border-green-500 text-green-800'
                  : 'bg-red-100 border-red-500 text-red-800'
              }`}
            >
              {isCorrect ? (
                <div className="flex flex-col items-center gap-1">
                  <div className="flex items-center gap-2 font-bold text-lg">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                    <span>¡Respuesta Correcta! ¡Conseguiste +5 Estrellas! ⭐</span>
                  </div>
                  <p className="text-xs">
                    El Cristal Verde (4) + el cristal amarillo (2) suman 6. ¡Balanza equilibrada!
                  </p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-1">
                  <p className="font-bold text-lg">¡Casi! Inténtalo una vez más.</p>
                  <p className="text-xs">
                    Recuerda: Necesitas sumar 4 para llegar a 6 (2 + 4 = 6).
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Controls Panel */}
        <div className="lg:col-span-4 space-y-5">
          {/* Robo Companion Hint Card */}
          <div className="bg-primary-container text-white p-5 rounded-3xl border-4 border-white/50 shadow-lg flex items-center gap-4">
            <img src={ROBO_IMAGE} alt="RoboExplorador" className="w-16 h-16 object-contain" />
            <div>
              <p className="font-label-bold text-sm font-bold">
                "¡Cadete! Recuerda que ambos lados de la balanza deben sumar exactamente el mismo
                peso."
              </p>
            </div>
          </div>

          {/* Options List */}
          <div className="bg-white cosmic-card rounded-3xl p-5 border-4 border-primary shadow-lg space-y-3">
            <h3 className="font-label-bold font-bold text-primary text-base">
              Selecciona el cristal correcto:
            </h3>

            <div className="space-y-2">
              {options.map((opt, idx) => (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(idx)}
                  disabled={isAnswered}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 font-bold text-sm transition-all cursor-pointer ${
                    selectedOption === idx
                      ? 'bg-secondary-container text-on-secondary-container border-secondary shadow-md scale-[1.02]'
                      : 'bg-surface-container hover:bg-surface-container-high border-outline-variant text-on-surface'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{opt.icon}</span>
                    <span>{opt.name}</span>
                  </div>
                  <span className="text-xs opacity-75">Peso = {opt.value}</span>
                </button>
              ))}
            </div>

            <div className="pt-2 flex gap-3">
              {!isAnswered ? (
                <button
                  onClick={handleVerify}
                  disabled={selectedOption === null}
                  className={`w-full py-3 rounded-full font-bold text-white shadow-md transition-all ${
                    selectedOption !== null
                      ? 'bg-tertiary-container hover:bg-tertiary cursor-pointer'
                      : 'bg-gray-300 cursor-not-allowed'
                  }`}
                >
                  ¡Comprobar Peso!
                </button>
              ) : (
                <button
                  onClick={handleReset}
                  className="w-full py-3 rounded-full font-bold bg-primary text-white hover:bg-primary-container flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <RefreshCw className="w-4 h-4" /> Intentar de nuevo
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
