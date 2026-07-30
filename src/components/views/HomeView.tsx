import React from 'react';
import { UserProfile, Mission, ViewMode } from '../../types';
import { playSoundEffect, ROBO_IMAGE } from '../../data/mockData';
import { Rocket, Target, Star, ChevronRight, Award, MessageSquare, BarChart3, Compass, Sparkles } from 'lucide-react';

interface HomeViewProps {
  user: UserProfile;
  missions: Mission[];
  onNavigate: (view: ViewMode) => void;
  onSelectMission: (mission: Mission) => void;
  soundEnabled: boolean;
}

export const HomeView: React.FC<HomeViewProps> = ({
  user,
  missions,
  onNavigate,
  onSelectMission,
  soundEnabled,
}) => {
  const handleStartMainMission = () => {
    if (soundEnabled) playSoundEffect('launch');
    // Navigate to coding-game directly as the main mission
    onNavigate('coding-game');
  };

  return (
    <div className="space-y-8 animate-fade-in font-['Quicksand',sans-serif] max-w-6xl mx-auto pb-8">
      {/* Challenge Message Box (Problem Statement Quote) */}
      <section className="w-full">
        <div className="bg-[#2a52be]/10 border-4 border-dashed border-[#0038a4] rounded-3xl p-5 md:p-6 text-center shadow-xs transition-transform hover:scale-[1.01]">
          <p className="text-sm md:text-base lg:text-lg font-bold text-[#0038a4] italic leading-relaxed">
            "Los estudiantes de 5 años del aula 'Generosos' presentan dificultades para orientarse en el espacio, reconocer posiciones y desplazarse siguiendo indicaciones espaciales, lo que limita la organización de sus movimientos y la relación con los objetos y personas de su entorno."
          </p>
        </div>
      </section>

      {/* Hero Section: Robot Mascot + Speech Bubble + Main Mission CTA */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
        {/* Robot Mascot Side */}
        <div className="lg:col-span-5 flex justify-center relative">
          <div className="relative w-64 md:w-80 h-72 md:h-80 flex items-center justify-center">
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-[#2a52be]/15 rounded-full blur-2xl animate-pulse" />
            
            <img
              src={ROBO_IMAGE}
              alt="RoboExplorador"
              className="w-full h-full object-contain drop-shadow-2xl animate-bounce relative z-10"
            />

            {/* Floating Compass Badge */}
            <div className="absolute -top-4 -right-2 bg-white p-2 rounded-2xl border-3 border-[#0038a4] shadow-lg animate-pulse z-20">
              <Compass className="w-8 h-8 text-[#0038a4]" />
            </div>
          </div>
        </div>

        {/* Content Side: Speech Bubble & Mission Card */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
          {/* Speech Bubble */}
          <div className="relative bg-white border-4 border-[#0038a4] p-6 md:p-8 rounded-[32px] shadow-xl max-w-xl">
            <div className="hidden lg:block absolute -left-4 top-10 w-0 h-0 border-t-12 border-t-transparent border-b-12 border-b-transparent border-r-16 border-r-[#0038a4]" />
            <p className="text-lg md:text-2xl font-extrabold text-[#1a1b22] leading-snug">
              ¡Hola explorador! Hoy viajaremos por diferentes caminos para aprender a ubicarnos en el espacio. ¿Estás listo para comenzar esta aventura?
            </p>
          </div>

          {/* Title & 3D Start Mission Button */}
          <div className="space-y-4 w-full flex flex-col items-center lg:items-start">
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#0038a4] tracking-tight">
                Misión: Aula Generosos
              </h1>
              <p className="text-base md:text-lg font-bold text-[#434653] mt-1">
                Exploradores del Espacio • Nivel 1
              </p>
            </div>

            {/* Main 3D Tactile Action Button */}
            <button
              onClick={handleStartMainMission}
              className="w-full sm:w-auto cosmic-btn-secondary px-8 md:px-12 py-5 rounded-full text-xl md:text-2xl font-black uppercase tracking-wider flex items-center justify-center gap-4 cursor-pointer group shadow-2xl transition-all"
              id="btn-comenzar-mision"
            >
              <span>Comenzar misión</span>
              <Rocket className="w-8 h-8 text-[#544600] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* General Objective Section */}
      <section className="w-full pt-4">
        <div className="bg-[#faf8ff] border-4 border-[#0038a4] rounded-[28px] p-6 md:p-8 shadow-xl flex flex-col md:flex-row items-center gap-6">
          <div className="w-20 h-20 shrink-0 rounded-full bg-[#2a52be] flex items-center justify-center text-white shadow-inner border-2 border-white">
            <Target className="w-10 h-10" />
          </div>
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-extrabold text-[#0038a4] flex items-center justify-center md:justify-start gap-2">
              <span>🎯</span> Objetivo General
            </h3>
            <p className="text-base md:text-lg font-semibold text-[#1a1b22] leading-relaxed">
              Lograr que los estudiantes de 5 años del aula 'Generosos' fortalezcan la orientación espacial, con el fin de desarrollar la capacidad para organizar sus movimientos y establecer relaciones espaciales al desplazarse en el espacio en el que se encuentran.
            </p>
          </div>
        </div>
      </section>

      {/* Linked Progress & Action Summary Cards */}
      <section className="w-full pt-2">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Progreso -> Navigates to Progress */}
          <div
            onClick={() => {
              if (soundEnabled) playSoundEffect('click');
              onNavigate('progress');
            }}
            className="bg-white border-4 border-[#0038a4] rounded-[24px] p-5 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1 cursor-pointer flex items-center gap-4 group"
            id="card-access-progreso"
          >
            <div className="w-16 h-16 rounded-full bg-[#2a52be] text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform">
              <BarChart3 className="w-8 h-8" />
            </div>
            <div>
              <p className="font-extrabold text-lg text-[#0038a4]">Progreso</p>
              <p className="font-bold text-base text-[#1a1b22]">{user.progressPercent}% Completado</p>
            </div>
          </div>

          {/* Card 2: Insignias -> Navigates to Rewards / Medals */}
          <div
            onClick={() => {
              if (soundEnabled) playSoundEffect('click');
              onNavigate('rewards');
            }}
            className="bg-white border-4 border-[#705d00] rounded-[24px] p-5 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1 cursor-pointer flex items-center gap-4 group"
            id="card-access-insignias"
          >
            <div className="w-16 h-16 rounded-full bg-[#fcd400] text-[#6e5c00] flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform">
              <Award className="w-8 h-8" />
            </div>
            <div>
              <p className="font-extrabold text-lg text-[#705d00]">Insignias</p>
              <p className="font-bold text-base text-[#1a1b22]">
                {Math.max(0, 3 - user.medals)} por ganar
              </p>
            </div>
          </div>

          {/* Card 3: Mensajes -> Navigates to RoboChat IA */}
          <div
            onClick={() => {
              if (soundEnabled) playSoundEffect('click');
              onNavigate('chat');
            }}
            className="bg-white border-4 border-[#00691b] rounded-[24px] p-5 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1 cursor-pointer flex items-center gap-4 group"
            id="card-access-mensajes"
          >
            <div className="w-16 h-16 rounded-full bg-[#00691b] text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform">
              <MessageSquare className="w-8 h-8" />
            </div>
            <div>
              <p className="font-extrabold text-lg text-[#00691b]">Mensajes</p>
              <p className="font-bold text-base text-[#1a1b22]">¡Tienes 1 nuevo!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Available Missions Overview Section */}
      <section className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#0038a4] flex items-center gap-2">
            <span>🚀</span> Misiones de Aprendizaje
          </h3>
          <button
            onClick={() => {
              if (soundEnabled) playSoundEffect('click');
              onNavigate('missions');
            }}
            className="font-bold text-base text-[#0038a4] hover:underline cursor-pointer flex items-center gap-1"
          >
            Ver todas las misiones <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {missions.map((mission) => {
            const handleMissionClick = () => {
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
                onClick={handleMissionClick}
                className="bg-white border-4 border-[#0038a4] rounded-[28px] p-5 flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition-all cursor-pointer hover:-translate-y-1 group"
                id={`home-mission-${mission.id}`}
              >
                <div className="w-full aspect-video bg-[#eeedf7] rounded-2xl mb-4 flex items-center justify-center overflow-hidden border-2 border-[#c4c5d5] relative">
                  <img
                    src={mission.image}
                    alt={mission.title}
                    className="w-3/4 h-3/4 object-contain group-hover:scale-110 transition-transform"
                  />
                  {mission.completed && (
                    <div className="absolute top-2 right-2 bg-[#00691b] text-white px-2 py-0.5 rounded-full font-bold text-xs shadow-md">
                      ✓ Ganada
                    </div>
                  )}
                </div>

                <h4 className="font-extrabold text-xl text-[#0038a4] mb-1">{mission.title}</h4>
                <p className="text-xs font-semibold text-[#434653] mb-4 line-clamp-2 px-1">
                  {mission.description}
                </p>

                <div className="mt-auto w-full pt-3 border-t border-[#c4c5d5] flex justify-between items-center">
                  <div className="flex items-center gap-1 font-extrabold text-sm text-[#705d00]">
                    <Star className="w-5 h-5 text-[#fcd400] fill-[#fcd400]" />
                    <span>+{mission.starsReward} Estrellas</span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMissionClick();
                    }}
                    className="cosmic-btn-tertiary px-5 py-2 text-sm font-bold rounded-full uppercase"
                  >
                    ¡Comenzar!
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

