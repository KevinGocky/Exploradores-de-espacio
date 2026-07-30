import React, { useState } from 'react';
import { UserProfile, Medal, Sticker } from '../../types';
import { playSoundEffect, TREASURE_IMAGE } from '../../data/mockData';
import { PrintableDiploma } from '../PrintableDiploma';
import { Award, Star, Sparkles, Printer, Lock, CheckCircle2 } from 'lucide-react';

interface RewardsViewProps {
  user: UserProfile;
  medals: Medal[];
  stickers: Sticker[];
  soundEnabled: boolean;
}

export const RewardsView: React.FC<RewardsViewProps> = ({
  user,
  medals,
  stickers,
  soundEnabled,
}) => {
  const [showDiploma, setShowDiploma] = useState(false);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-display-xl text-3xl md:text-4xl text-primary font-bold flex items-center gap-2">
            <Award className="w-8 h-8 text-secondary" /> Tus Tesoros Galácticos
          </h2>
          <p className="font-body-lg text-on-surface-variant font-medium">
            ¡Colecciona medallas, estampas mágicas y desbloquea tu Diploma de Honor!
          </p>
        </div>

        <button
          onClick={() => {
            if (soundEnabled) playSoundEffect('click');
            setShowDiploma(true);
          }}
          className="tactile-button bg-secondary-container hover:bg-secondary text-on-secondary-container px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2 shadow-lg cursor-pointer"
          id="btn-open-diploma"
        >
          <Printer className="w-5 h-5 text-secondary" /> Ver Diploma de Honor
        </button>
      </div>

      {/* Super Chest Progress Card */}
      <div className="bg-surface-container-lowest rounded-3xl border-4 border-primary p-6 shadow-xl flex flex-col md:flex-row items-center gap-6">
        <img
          src={TREASURE_IMAGE}
          alt="Cofre del Tesoro"
          className="w-32 h-32 object-contain drop-shadow-xl animate-bounce"
        />
        <div className="flex-1 space-y-3 w-full">
          <div className="flex justify-between items-end">
            <div>
              <span className="px-3 py-0.5 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold uppercase">
                Próximo Gran Premio
              </span>
              <h3 className="font-display-xl text-2xl font-bold text-primary mt-1">
                Super Cofre del Tesoro Galáctico
              </h3>
            </div>
            <span className="font-bold text-lg text-secondary">
              {user.energyCrystals} / 1,000 Cristales
            </span>
          </div>

          <div className="w-full h-6 bg-surface-variant rounded-full border-2 border-outline-variant overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-secondary to-yellow-400 rounded-full transition-all duration-1000"
              style={{ width: `${(user.energyCrystals / 1000) * 100}%` }}
            />
          </div>
          <p className="text-xs text-on-surface-variant font-medium">
            ¡Gana más misiones para completar los 150 cristales restantes y abrir el cofre!
          </p>
        </div>
      </div>

      {/* Medals Gallery */}
      <div className="space-y-4">
        <h3 className="font-headline-lg text-2xl font-bold text-primary flex items-center gap-2">
          <Award className="w-6 h-6 text-secondary" /> Galería de Medallas de Honor
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {medals.map((medal) => (
            <div
              key={medal.id}
              className={`rounded-3xl border-4 p-5 flex items-start gap-4 transition-all shadow-md ${
                medal.unlocked
                  ? 'bg-white border-primary hover:shadow-xl'
                  : 'bg-surface-dim border-outline opacity-60'
              }`}
            >
              <div
                className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center shrink-0 ${medal.bgClass}`}
              >
                {medal.unlocked ? (
                  <span className="material-symbols-outlined text-3xl">{medal.icon}</span>
                ) : (
                  <Lock className="w-6 h-6" />
                )}
              </div>
              <div>
                <h4 className="font-label-bold font-bold text-base text-primary">
                  {medal.name}
                </h4>
                <p className="text-xs text-on-surface-variant font-medium mt-1">
                  {medal.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sticker Album */}
      <div className="space-y-4">
        <h3 className="font-headline-lg text-2xl font-bold text-primary flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-secondary" /> Álbum de Estampas Cósmicas
        </h3>

        <div className="bg-surface-container-lowest rounded-3xl border-4 border-primary p-6 shadow-xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {stickers.map((st) => (
            <div
              key={st.id}
              onClick={() => {
                if (soundEnabled) playSoundEffect('star');
              }}
              className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center text-center cursor-pointer hover:scale-110 transition-transform ${st.bgClass} ${st.rotation}`}
            >
              <span className="material-symbols-outlined text-4xl mb-1">{st.icon}</span>
              <span className="font-bold text-xs">{st.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Printable Diploma Modal */}
      {showDiploma && (
        <PrintableDiploma
          user={user}
          onClose={() => setShowDiploma(false)}
          soundEnabled={soundEnabled}
        />
      )}
    </div>
  );
};
