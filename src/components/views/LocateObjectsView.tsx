import React, { useState, useEffect } from 'react';
import { UserProfile } from '../../types';
import { playSoundEffect, ROBO_IMAGE, TREASURE_IMAGE } from '../../data/mockData';
import { Sparkles, Star, Rocket, Compass, Package, CheckCircle2, RotateCcw, ArrowRight } from 'lucide-react';

interface LocateObjectsViewProps {
  user: UserProfile;
  onRewardStars: (stars: number) => void;
  onCompleteMission?: (missionId: string) => void;
  onNavigateBack: () => void;
  soundEnabled: boolean;
}

interface GameObject {
  id: string;
  name: string;
  icon: 'star' | 'treasure' | 'rocket' | 'compass';
  topPercent: number; // Y position in space
  leftPercent: number; // X position in space
  found: boolean;
  hintMsg: string;
}

export const LocateObjectsView: React.FC<LocateObjectsViewProps> = ({
  user,
  onRewardStars,
  onCompleteMission,
  onNavigateBack,
  soundEnabled,
}) => {
  const [selectedObjectId, setSelectedObjectId] = useState<string | null>('star');
  const [foundObjects, setFoundObjects] = useState<Record<string, boolean>>({});
  const [roboMessage, setRoboMessage] = useState<string>(
    '¡Ayúdame a encontrar los objetos perdidos en el espacio!'
  );
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(true);
  const [showVictoryModal, setShowVictoryModal] = useState<boolean>(false);
  const [hasRewarded, setHasRewarded] = useState<boolean>(false);

  // Initial 4 objects
  const [objects, setObjects] = useState<GameObject[]>([
    {
      id: 'star',
      name: 'Estrella',
      icon: 'star',
      topPercent: 32,
      leftPercent: 22,
      found: false,
      hintMsg: 'La Estrella brilla cerca de la constelación superior izquierda.',
    },
    {
      id: 'treasure',
      name: 'Tesoro',
      icon: 'treasure',
      topPercent: 68,
      leftPercent: 38,
      found: false,
      hintMsg: 'El Tesoro se esconde en el sector inferior.',
    },
    {
      id: 'rocket',
      name: 'Cohete',
      icon: 'rocket',
      topPercent: 46,
      leftPercent: 82,
      found: false,
      hintMsg: 'El Cohete está listo para despegar al lado derecho.',
    },
    {
      id: 'compass',
      name: 'Brújula',
      icon: 'compass',
      topPercent: 52,
      leftPercent: 50,
      found: false,
      hintMsg: 'La Brújula galáctica señala justo el centro del mapa.',
    },
  ]);

  // Timer effect
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && !showVictoryModal) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, showVictoryModal]);

  const foundCount = Object.values(foundObjects).filter(Boolean).length;

  const handleSelectToolbarItem = (id: string) => {
    if (soundEnabled) playSoundEffect('click');
    setSelectedObjectId(id);
    const obj = objects.find((o) => o.id === id);
    if (obj) {
      if (foundObjects[id]) {
        setRoboMessage(`¡Ya encontraste la ${obj.name}! ¡Excelente!`);
      } else {
        setRoboMessage(obj.hintMsg);
      }
    }
  };

  const handleFindObject = (id: string) => {
    if (foundObjects[id]) return;

    if (soundEnabled) playSoundEffect('star');

    const newFound = { ...foundObjects, [id]: true };
    setFoundObjects(newFound);
    setSelectedObjectId(id);

    const targetObj = objects.find((o) => o.id === id);
    const currentFoundCount = Object.values(newFound).filter(Boolean).length;

    if (currentFoundCount === 4) {
      if (soundEnabled) playSoundEffect('success');
      setIsTimerRunning(false);
      setRoboMessage('¡Fantástico! ¡Encontraste todos los objetos en el espacio!');
      setTimeout(() => {
        setShowVictoryModal(true);
        if (!hasRewarded) {
          onRewardStars(5);
          if (onCompleteMission) onCompleteMission('m3');
          setHasRewarded(true);
        }
      }, 600);
    } else {
      setRoboMessage(
        `¡Encontraste la ${targetObj?.name || 'objeto'}! ¡Faltan ${
          4 - currentFoundCount
        } objetos!`
      );
    }
  };

  const handleResetGame = () => {
    if (soundEnabled) playSoundEffect('click');
    setFoundObjects({});
    setSelectedObjectId('star');
    setRoboMessage('¡Ayúdame a encontrar los objetos perdidos en el espacio!');
    setTimerSeconds(0);
    setIsTimerRunning(true);
    setShowVictoryModal(false);
    setHasRewarded(false);
  };

  const formatTimer = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full space-y-6 animate-fade-in font-['Quicksand',sans-serif]">
      {/* Game Header Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Mission Title Badge */}
        <div className="flex items-center gap-3 px-6 py-3 bg-[#faf8ff] border-4 border-[#0038a4] rounded-full shadow-md">
          <Compass className="w-7 h-7 text-[#0038a4]" />
          <h1 className="text-xl sm:text-2xl font-bold text-[#0038a4] tracking-tight">
            Misión: Ubica los Objetos
          </h1>
        </div>

        {/* Counter & Progress Bar */}
        <div className="bg-[#eeedf7] border-3 border-[#c4c5d5] rounded-3xl p-3 sm:px-6 sm:py-3 flex items-center gap-4 shadow-sm w-full sm:w-auto justify-between">
          <span className="text-base sm:text-lg font-bold text-[#1a1b22]">
            Encontrados:{' '}
            <span className="text-[#0038a4] font-black">{foundCount}</span>/4
          </span>

          {/* Star Yellow Progress Pill */}
          <div className="w-32 sm:w-44 h-5 bg-[#e2e1eb] rounded-full overflow-hidden relative border border-[#c4c5d5]">
            <div
              className="h-full bg-[#fcd400] transition-all duration-500 flex items-center justify-end pr-1"
              style={{ width: `${(foundCount / 4) * 100}%` }}
            >
              {foundCount > 0 && (
                <span className="text-xs font-bold text-[#6e5c00]">⭐</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Cosmic Canvas */}
      <div className="relative w-full h-[420px] sm:h-[480px] rounded-[32px] overflow-hidden border-4 border-[#0038a4] bg-gradient-to-b from-[#060a17] via-[#0d1636] to-[#18285a] shadow-2xl">
        {/* Starry Sky Background Decor */}
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />
        
        {/* Constellation overlay lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-25">
          <line x1="22%" y1="32%" x2="50%" y2="52%" stroke="#b5c4ff" strokeWidth="2" strokeDasharray="4 4" />
          <line x1="50%" y1="52%" x2="82%" y2="46%" stroke="#b5c4ff" strokeWidth="2" strokeDasharray="4 4" />
          <line x1="50%" y1="52%" x2="38%" y2="68%" stroke="#b5c4ff" strokeWidth="2" strokeDasharray="4 4" />
        </svg>

        {/* Hidden Objects Scattered in Space */}
        {objects.map((obj) => {
          const isFound = !!foundObjects[obj.id];
          const isSelected = selectedObjectId === obj.id;

          return (
            <div
              key={obj.id}
              onClick={() => handleFindObject(obj.id)}
              style={{
                top: `${obj.topPercent}%`,
                left: `${obj.leftPercent}%`,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group transition-all duration-300 ${
                isFound ? 'scale-110' : 'hover:scale-110'
              }`}
            >
              {/* Target Signal / Radar Rings */}
              {isSelected && !isFound && (
                <div className="absolute -inset-6 rounded-full border-2 border-dashed border-[#fcd400] animate-spin-slow pointer-events-none" />
              )}

              {/* Glowing Ambient Halo when Selected */}
              {isSelected && (
                <div className="absolute -inset-4 rounded-full bg-[#fcd400]/25 blur-md animate-pulse-glow pointer-events-none" />
              )}

              {/* Object Visual Representation */}
              <div
                className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center transition-all ${
                  isFound
                    ? 'bg-[#00691b] border-4 border-[#83e881] text-white shadow-[0_0_20px_rgba(131,232,129,0.8)]'
                    : 'bg-[#ffffff]/10 backdrop-blur-md border-2 border-[#b5c4ff]/40 text-[#b5c4ff] hover:border-[#fcd400] hover:text-[#fcd400]'
                }`}
              >
                {obj.icon === 'star' && (
                  <Star
                    className={`w-9 h-9 sm:w-11 sm:h-11 ${
                      isFound ? 'fill-[#fcd400] text-[#fcd400] animate-bounce' : 'opacity-80'
                    }`}
                  />
                )}
                {obj.icon === 'treasure' && (
                  <Package
                    className={`w-9 h-9 sm:w-11 sm:h-11 ${
                      isFound ? 'text-[#fcd400] animate-bounce' : 'opacity-80'
                    }`}
                  />
                )}
                {obj.icon === 'rocket' && (
                  <Rocket
                    className={`w-9 h-9 sm:w-11 sm:h-11 ${
                      isFound ? 'text-[#fcd400] animate-bounce' : 'opacity-80'
                    }`}
                  />
                )}
                {obj.icon === 'compass' && (
                  <Compass
                    className={`w-9 h-9 sm:w-11 sm:h-11 ${
                      isFound ? 'text-[#fcd400] animate-bounce' : 'opacity-80'
                    }`}
                  />
                )}

                {/* Found Green Checkmark Badge */}
                {isFound && (
                  <div className="absolute -top-1 -right-1 bg-[#83e881] text-[#002204] rounded-full p-1 border-2 border-white shadow-md">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                )}
              </div>

              {/* Item Name Label Tag on Hover/Found */}
              <div
                className={`mt-2 px-3 py-1 text-center font-bold text-xs sm:text-sm rounded-full whitespace-nowrap transition-all shadow-md ${
                  isFound
                    ? 'bg-[#00691b] text-white border border-[#83e881]'
                    : isSelected
                    ? 'bg-[#fcd400] text-[#6e5c00] border border-[#ffffff]'
                    : 'bg-[#0038a4]/80 text-white opacity-80 group-hover:opacity-100'
                }`}
              >
                {obj.name}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Controls & Robot Speech Helper Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Selector Toolbar - The 4 Visual Cards */}
        <div className="lg:col-span-8 bg-[#ffffff] border-4 border-[#0038a4] rounded-[28px] p-4 sm:p-5 shadow-lg flex items-center justify-around gap-2 sm:gap-4 overflow-x-auto">
          {objects.map((obj) => {
            const isFound = !!foundObjects[obj.id];
            const isSelected = selectedObjectId === obj.id;

            return (
              <button
                key={obj.id}
                onClick={() => handleSelectToolbarItem(obj.id)}
                className={`flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl min-w-[80px] sm:min-w-[110px] min-h-[96px] transition-all cursor-pointer border-3 ${
                  isSelected
                    ? 'bg-[#2a52be]/10 border-[#0038a4] shadow-md scale-105'
                    : 'bg-[#f3f3fc] border-[#c4c5d5] hover:border-[#0038a4] hover:bg-white'
                }`}
              >
                {/* Round Icon Housing */}
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center border-2 transition-all ${
                    isFound
                      ? 'bg-[#00691b] border-[#83e881] text-white'
                      : isSelected
                      ? 'bg-[#0038a4] border-[#0038a4] text-white shadow-md'
                      : 'bg-white border-[#c4c5d5] text-[#0038a4]'
                  }`}
                >
                  {obj.icon === 'star' && <Star className="w-7 h-7 sm:w-8 sm:h-8" />}
                  {obj.icon === 'treasure' && <Package className="w-7 h-7 sm:w-8 sm:h-8" />}
                  {obj.icon === 'rocket' && <Rocket className="w-7 h-7 sm:w-8 sm:h-8" />}
                  {obj.icon === 'compass' && <Compass className="w-7 h-7 sm:w-8 sm:h-8" />}
                </div>

                {/* Card Title */}
                <span
                  className={`mt-2 font-bold text-sm sm:text-base ${
                    isFound
                      ? 'text-[#00691b]'
                      : isSelected
                      ? 'text-[#0038a4]'
                      : 'text-[#434653]'
                  }`}
                >
                  {obj.name}
                </span>

                {/* Found indicator */}
                {isFound && (
                  <span className="text-[10px] font-extrabold text-[#00691b] uppercase tracking-wider">
                    ✓ Encontrado
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* RoboExplorador Speech Assistant Card */}
        <div className="lg:col-span-4 flex items-center bg-[#ffffff] border-4 border-[#0038a4] rounded-[28px] p-4 shadow-lg gap-3">
          {/* Speech Bubble */}
          <div className="flex-1 bg-[#faf8ff] border-2 border-[#c4c5d5] rounded-2xl p-3 relative shadow-inner">
            <p className="text-xs sm:text-sm font-bold text-[#1a1b22] leading-snug">
              {roboMessage}
            </p>
            {/* Bubble Tail */}
            <div className="absolute right-0 top-1/2 translate-x-2 -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-l-8 border-l-[#faf8ff]" />
          </div>

          {/* Robo Avatar */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-2xl overflow-hidden border-2 border-[#0038a4] bg-[#eeedf7]">
            <img
              src={ROBO_IMAGE}
              alt="RoboExplorador"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Victory Modal - "¡MISIÓN CUMPLIDA!" (Screenshot 2 Match) */}
      {showVictoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in font-['Quicksand',sans-serif]">
          <div className="bg-[#ffffff] border-4 border-[#0038a4] rounded-[32px] p-6 sm:p-10 max-w-2xl w-full shadow-2xl relative space-y-6 text-center">
            {/* Star Icon Decor Top Left */}
            <div className="absolute top-4 left-6 text-[#fcd400] text-3xl">⭐</div>

            {/* Title Header */}
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0038a4] uppercase tracking-tight">
                ¡MISIÓN CUMPLIDA!
              </h2>
              <p className="text-base sm:text-lg font-bold text-[#434653] max-w-md mx-auto">
                ¡Increíble trabajo, explorador! Has superado el desafío con éxito.
              </p>
            </div>

            {/* Center Graphic Layout: Robo speech + Badges + Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              {/* Left Column: Robo Speech Card */}
              <div className="bg-[#faf8ff] border-2 border-[#c4c5d5] rounded-2xl p-4 flex gap-3 items-center text-left">
                <img
                  src={ROBO_IMAGE}
                  alt="Robo"
                  className="w-16 h-16 rounded-xl border border-[#0038a4] object-cover shrink-0"
                />
                <div className="text-xs font-medium text-[#1a1b22] space-y-1">
                  <p className="font-bold text-[#0038a4] text-sm">
                    ¡Hola, explorador! 👋
                  </p>
                  <p>Soy RoboExplorador. ¡Lo hiciste de maravilla!</p>
                </div>
              </div>

              {/* Right Column: Reward Badges & Stats Card */}
              <div className="space-y-3">
                {/* Badges preview row */}
                <div className="flex justify-center gap-2">
                  <div className="w-12 h-12 rounded-xl bg-[#fcd400]/20 border-2 border-[#fcd400] flex items-center justify-center text-2xl shadow-sm">
                    📦
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-[#fcd400]/20 border-2 border-[#fcd400] flex items-center justify-center text-2xl shadow-sm">
                    ⭐
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-[#fcd400]/20 border-2 border-[#fcd400] flex items-center justify-center text-2xl shadow-sm">
                    🧭
                  </div>
                </div>

                {/* Stats Bar (Tiempo & Estrellas) */}
                <div className="bg-[#eeedf7] border-2 border-[#c4c5d5] rounded-2xl p-3 flex justify-around items-center">
                  <div>
                    <span className="text-[10px] font-extrabold text-[#747684] uppercase tracking-wider block">
                      TIEMPO
                    </span>
                    <span className="text-lg font-black text-[#1a1b22]">
                      {formatTimer(timerSeconds)}
                    </span>
                  </div>
                  <div className="h-8 w-px bg-[#c4c5d5]" />
                  <div>
                    <span className="text-[10px] font-extrabold text-[#747684] uppercase tracking-wider block">
                      ESTRELLAS
                    </span>
                    <span className="text-lg font-black text-[#0038a4] flex items-center gap-1 justify-center">
                      ⭐ 3 / 3
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Treasure Reward Banner */}
            <div className="bg-[#fcd400]/15 border-2 border-dashed border-[#fcd400] rounded-2xl p-4 flex flex-col items-center justify-center space-y-2">
              <img
                src={TREASURE_IMAGE}
                alt="Premio Tesoro"
                className="w-24 h-20 object-contain drop-shadow-md animate-bounce"
              />
              <span className="text-base font-extrabold text-[#705d00]">
                ¡Tienes un premio! (+5 Estrellas Espaciales)
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => {
                  if (soundEnabled) playSoundEffect('click');
                  setShowVictoryModal(false);
                  onNavigateBack();
                }}
                className="cosmic-btn-primary py-4 px-6 text-lg font-bold flex-1 flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
              >
                ¡CONTINUAR AVENTURA! <Rocket className="w-6 h-6" />
              </button>

              <button
                onClick={handleResetGame}
                className="cosmic-btn-neutral py-4 px-6 text-lg font-bold flex-1 flex items-center justify-center gap-2 cursor-pointer"
              >
                Volver a jugar <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default LocateObjectsView;
