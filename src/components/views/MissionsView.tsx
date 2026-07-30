import React, { useState } from 'react';
import { Mission, ViewMode } from '../../types';
import { playSoundEffect } from '../../data/mockData';
import { Rocket, Star, CheckCircle, ShieldAlert } from 'lucide-react';

interface MissionsViewProps {
  missions: Mission[];
  onNavigate: (view: ViewMode) => void;
  onSelectMission: (mission: Mission) => void;
  soundEnabled: boolean;
}

export const MissionsView: React.FC<MissionsViewProps> = ({
  missions,
  onNavigate,
  onSelectMission,
  soundEnabled,
}) => {
  const [filter, setFilter] = useState<'Todos' | 'Fácil' | 'Medio' | 'Difícil'>('Todos');

  const filteredMissions = missions.filter((m) => {
    if (filter === 'Todos') return true;
    return m.difficulty === filter;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-display-xl text-3xl md:text-4xl text-primary font-bold flex items-center gap-2">
            <Rocket className="w-8 h-8 text-secondary" /> Centro de Misiones Galácticas
          </h2>
          <p className="font-body-lg text-on-surface-variant font-medium">
            ¡Elige tu próxima gran aventura espacial y gana cristales de energía!
          </p>
        </div>

        {/* Difficulty Filter Tabs */}
        <div className="flex bg-surface-container p-1 rounded-2xl border-2 border-outline-variant">
          {(['Todos', 'Fácil', 'Medio', 'Difícil'] as const).map((diff) => (
            <button
              key={diff}
              onClick={() => {
                if (soundEnabled) playSoundEffect('click');
                setFilter(diff);
              }}
              className={`px-3.5 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                filter === diff
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredMissions.map((mission) => {
          const handleAction = () => {
            if (soundEnabled) playSoundEffect('click');
            if (mission.id === 'm3' || mission.title.toLowerCase().includes('ubica')) {
              onNavigate('locate-objects');
            } else if (mission.isSpecialCodeGame) {
              onNavigate('coding-game');
            } else {
              onSelectMission(mission);
            }
          };

          return (
            <div
              key={mission.id}
              onClick={handleAction}
              className="mission-card bg-surface-container-lowest rounded-3xl border-4 border-primary p-5 flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition-all cursor-pointer hover:-translate-y-1"
            >
              <div className="w-full aspect-square bg-surface-container rounded-2xl mb-4 flex items-center justify-center overflow-hidden border-2 border-outline-variant relative">
                {mission.isSpecialCodeGame ? (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl">
                    <Rocket className="w-16 h-16 text-white animate-pulse" />
                  </div>
                ) : (
                  <img
                    src={mission.image}
                    alt={mission.title}
                    className="w-3/4 h-3/4 object-contain"
                  />
                )}
                {mission.completed && (
                  <div className="absolute top-2 right-2 bg-green-500 text-white p-1.5 rounded-full shadow-md flex items-center gap-1 text-xs font-bold">
                    <CheckCircle className="w-4 h-4" /> Ganada
                  </div>
                )}
              </div>

              <h3 className="font-label-bold font-bold text-lg mb-1">{mission.title}</h3>
              <p className="text-xs text-on-surface-variant mb-3 line-clamp-2 px-1">
                {mission.description}
              </p>

              <div className="flex gap-2 mb-4">
                <span className="px-2.5 py-0.5 bg-tertiary-fixed text-on-tertiary-fixed rounded-md text-xs font-bold">
                  Nivel {mission.level}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-md text-xs font-bold uppercase ${
                    mission.difficulty === 'Fácil'
                      ? 'bg-primary-fixed text-on-primary-fixed'
                      : mission.difficulty === 'Medio'
                      ? 'bg-surface-variant text-on-surface-variant'
                      : 'bg-error-container text-on-error-container'
                  }`}
                >
                  {mission.difficulty}
                </span>
              </div>

              <div className="mt-auto w-full pt-3 border-t border-outline-variant flex justify-between items-center">
                <div className="flex items-center gap-1 font-bold text-sm text-on-surface-variant">
                  <Star className="w-4 h-4 text-secondary fill-secondary" />
                  <span>{mission.starsReward} Estrellas</span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAction();
                  }}
                  className="tactile-button bg-primary-container text-white px-5 py-2 rounded-full font-bold text-sm hover:bg-primary cursor-pointer"
                >
                  ¡Comenzar!
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
