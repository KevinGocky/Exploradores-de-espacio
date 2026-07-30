import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { playSoundEffect } from '../../data/mockData';
import { Settings, User, Moon, Sun, Volume2, VolumeX, RefreshCw } from 'lucide-react';

interface SettingsViewProps {
  user: UserProfile;
  onUpdateUser: (updated: Partial<UserProfile>) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onResetProgress: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  user,
  onUpdateUser,
  isDarkMode,
  onToggleDarkMode,
  soundEnabled,
  onToggleSound,
  onResetProgress,
}) => {
  const [name, setName] = useState(user.name);

  const avatars = [
    {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJISYDwMp2bmZOcV67sKUrjhAmrcIESmgFaMKNHhbKECYXDY_N4BCMa-PcVw4J4tpM_GJkFv5vlED8HGsbB8CDUsfeeRP82MWp97J72w59vKOUJ-dSPsDUCkTTFtBY2XNC7_x1Nx3yo165KV7-WzOEF8va_jIVQ5rDpAf8MndioylQyCzPutOxUyGexn8cb3kdrCiytSVeI645nWDtu8C_6-8vvi-MPqcHvexMgoiimkC4bbPRevJbGg',
      label: 'Cadete Leo',
    },
    {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZoJD9LAD3OQpYEnPmo3NSREXounh0lzW8x-QCbeZLekHGHDHE1gb0ARYHf-7BEFionW2h2UitTmCC69K3t5sHCgaSrc8MvOb_F4jDAYx43HoYkHZ6cA8BM8bZJD9gymzF2jYsohXydD94ROdKExKCSUdWjaR-n1sTXSAX5fQKrh-uuRdC65pLpGiF_724c19Z1g4KCYniFd4C7gBzk235ADQs8E08aE5fCmwPSNHHxa71GCU79xfb7A',
      label: 'Cadete Mia',
    },
  ];

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (soundEnabled) playSoundEffect('click');
    onUpdateUser({ name });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h2 className="font-display-xl text-3xl md:text-4xl text-primary font-bold flex items-center gap-2">
          <Settings className="w-8 h-8 text-secondary" /> Configuración de la Nave
        </h2>
        <p className="font-body-lg text-on-surface-variant font-medium">
          Personaliza tu perfil de explorador, tema visual y sonidos.
        </p>
      </div>

      {/* Profile Avatar & Name Editor */}
      <div className="bg-white cosmic-card rounded-3xl p-6 border-4 border-primary shadow-xl space-y-5">
        <h3 className="font-display-xl text-2xl font-bold text-primary flex items-center gap-2">
          <User className="w-6 h-6 text-secondary" /> Tu Personaje Explorador
        </h3>

        <form onSubmit={handleSaveName} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-primary mb-1">
              Nombre del Explorador:
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 p-3 rounded-2xl border-2 border-outline-variant font-bold text-sm bg-surface-container"
              />
              <button
                type="submit"
                className="px-6 bg-primary text-white font-bold rounded-2xl hover:bg-primary-container cursor-pointer shadow"
              >
                Guardar
              </button>
            </div>
          </div>
        </form>

        <div>
          <label className="block text-xs font-bold text-primary mb-2">
            Elige tu Traje Espacial:
          </label>
          <div className="flex gap-4">
            {avatars.map((av) => (
              <div
                key={av.label}
                onClick={() => {
                  if (soundEnabled) playSoundEffect('click');
                  onUpdateUser({ avatarUrl: av.url });
                }}
                className={`p-2 rounded-2xl border-4 cursor-pointer transition-all ${
                  user.avatarUrl === av.url
                    ? 'border-secondary bg-secondary-container scale-105 shadow-md'
                    : 'border-outline-variant hover:border-primary'
                }`}
              >
                <img src={av.url} alt={av.label} className="w-20 h-20 rounded-xl object-cover" />
                <span className="block text-center text-xs font-bold mt-1">{av.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Preferences Toggles */}
      <div className="bg-white cosmic-card rounded-3xl p-6 border-4 border-primary shadow-xl space-y-4">
        <h3 className="font-display-xl text-2xl font-bold text-primary">Preferencia del Sistema</h3>

        <div className="flex justify-between items-center p-4 bg-surface-container rounded-2xl border border-outline-variant">
          <div className="flex items-center gap-3">
            {isDarkMode ? (
              <Sun className="w-6 h-6 text-yellow-400" />
            ) : (
              <Moon className="w-6 h-6 text-primary" />
            )}
            <div>
              <span className="font-bold text-sm text-on-surface block">
                Modo Noche Cósmico
              </span>
              <span className="text-xs text-on-surface-variant font-medium">
                Apariencia temática de galaxia oscura.
              </span>
            </div>
          </div>
          <button
            onClick={onToggleDarkMode}
            className={`w-14 h-8 rounded-full p-1 transition-colors cursor-pointer ${
              isDarkMode ? 'bg-secondary' : 'bg-gray-300'
            }`}
          >
            <div
              className={`w-6 h-6 rounded-full bg-white transition-transform ${
                isDarkMode ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="flex justify-between items-center p-4 bg-surface-container rounded-2xl border border-outline-variant">
          <div className="flex items-center gap-3">
            {soundEnabled ? (
              <Volume2 className="w-6 h-6 text-primary" />
            ) : (
              <VolumeX className="w-6 h-6 opacity-50" />
            )}
            <div>
              <span className="font-bold text-sm text-on-surface block">
                Efectos de Sonido Espaciales
              </span>
              <span className="text-xs text-on-surface-variant font-medium">
                Sonidos sintetizados para botones y estrellas.
              </span>
            </div>
          </div>
          <button
            onClick={onToggleSound}
            className={`w-14 h-8 rounded-full p-1 transition-colors cursor-pointer ${
              soundEnabled ? 'bg-primary' : 'bg-gray-300'
            }`}
          >
            <div
              className={`w-6 h-6 rounded-full bg-white transition-transform ${
                soundEnabled ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="pt-4 border-t border-outline-variant">
          <button
            onClick={() => {
              if (confirm('¿Estás seguro de reiniciar las misiones?')) {
                onResetProgress();
              }
            }}
            className="w-full py-3 bg-red-100 text-red-700 hover:bg-red-200 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer border border-red-300"
          >
            <RefreshCw className="w-4 h-4" /> Reiniciar Progreso del Cadete
          </button>
        </div>
      </div>
    </div>
  );
};
