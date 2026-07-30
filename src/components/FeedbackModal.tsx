import React from 'react';
import { playSoundEffect, ROBO_IMAGE, TREASURE_IMAGE } from '../data/mockData';
import { Star, RotateCcw, Map, Rocket, Sparkles, X } from 'lucide-react';

interface FeedbackModalProps {
  success: boolean;
  onClose: () => void;
  onRetry: () => void;
  soundEnabled: boolean;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({
  success,
  onClose,
  onRetry,
  soundEnabled,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fade-in font-['Quicksand',sans-serif]">
      <div className="bg-[#faf8ff] border-4 border-[#0038a4] rounded-[32px] p-6 sm:p-8 max-w-lg w-full relative text-center space-y-5 shadow-2xl overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#747684] hover:text-[#0038a4] rounded-full hover:bg-[#eeedf7] cursor-pointer transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Robo Explorador Image with Speech Bubble */}
        <div className="relative flex justify-center items-center pt-2">
          <div className="relative w-44 sm:w-52 h-36 flex items-center justify-center">
            <img
              src={ROBO_IMAGE}
              alt="RoboExplorador"
              className="w-full h-full object-contain drop-shadow-md animate-bounce"
            />
          </div>
        </div>

        {/* Title & Speech Description */}
        <div className="space-y-3 px-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0038a4] tracking-tight">
            {success
              ? '¡MISIÓN CUMPLIDA!'
              : '¡Vas por muy buen camino, Explorador!'}
          </h2>

          <p className="text-sm sm:text-base font-semibold text-[#434653] max-w-md mx-auto leading-relaxed">
            {success
              ? '¡Increíble trabajo, explorador! Has programado la ruta perfecta y llegado a la base secreta.'
              : '¡No te detengas! Tu robot amigo sabe que puedes encontrar el tesoro muy pronto. ¿Lo intentamos una vez más juntos?'}
          </p>
        </div>

        {/* Treasure Badges Row */}
        <div className="flex justify-center items-center gap-3 py-1">
          <div className="w-14 h-14 rounded-full bg-[#faf8ff] border-3 border-[#00691b] p-1 flex items-center justify-center shadow-md">
            <img src={TREASURE_IMAGE} alt="Tesoro 1" className="w-10 h-10 object-contain" />
          </div>
          <div className="w-14 h-14 rounded-full bg-[#faf8ff] border-3 border-[#fcd400] p-1 flex items-center justify-center shadow-md scale-110">
            <img src={TREASURE_IMAGE} alt="Tesoro 2" className="w-10 h-10 object-contain" />
          </div>
          <div className="w-14 h-14 rounded-full bg-[#eeedf7] border-3 border-[#c4c5d5] p-1 flex items-center justify-center grayscale opacity-60">
            <img src={TREASURE_IMAGE} alt="Tesoro 3" className="w-10 h-10 object-contain" />
          </div>
        </div>

        {/* Buttons Row */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          {success ? (
            <button
              onClick={() => {
                if (soundEnabled) playSoundEffect('click');
                onClose();
              }}
              className="cosmic-btn-tertiary py-4 px-6 text-base sm:text-lg font-bold flex-1 flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wide"
            >
              <Rocket className="w-6 h-6" /> ¡Continuar Aventura!
            </button>
          ) : (
            <button
              onClick={() => {
                if (soundEnabled) playSoundEffect('click');
                onRetry();
              }}
              className="cosmic-btn-tertiary py-4 px-6 text-base sm:text-lg font-bold flex-1 flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wide"
            >
              <RotateCcw className="w-5 h-5" /> ¡Intentar de nuevo!
            </button>
          )}

          <button
            onClick={() => {
              if (soundEnabled) playSoundEffect('click');
              onClose();
            }}
            className="cosmic-btn-neutral py-4 px-6 text-base sm:text-lg font-bold flex-1 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Map className="w-5 h-5" /> Volver al mapa
          </button>
        </div>

        {/* Dashed Footer Pill Banner */}
        <div className="mx-auto w-fit px-5 py-2.5 rounded-full border-2 border-dashed border-[#0038a4] bg-[#e2e1eb]/40 flex items-center justify-center gap-2">
          <img src={TREASURE_IMAGE} alt="Treasure" className="w-6 h-6 object-contain" />
          <span className="text-xs sm:text-sm font-bold text-[#0038a4]">
            {success ? '¡Cofre del Tesoro Abierto!' : '¡Sigue así para abrir el cofre!'}
          </span>
        </div>
      </div>
    </div>
  );
};

