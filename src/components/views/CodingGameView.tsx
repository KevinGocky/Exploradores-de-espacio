import React, { useState } from 'react';
import { CommandBlock, UserProfile } from '../../types';
import { playSoundEffect, ROBO_IMAGE } from '../../data/mockData';
import {
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Rocket,
  Plus,
  Trash2,
  RefreshCw,
  Award,
} from 'lucide-react';

interface CodingGameViewProps {
  user: UserProfile;
  onRewardStars: (stars: number) => void;
  onOpenFeedbackModal: (success: boolean) => void;
  soundEnabled: boolean;
}

export const CodingGameView: React.FC<CodingGameViewProps> = ({
  onRewardStars,
  onOpenFeedbackModal,
  soundEnabled,
}) => {
  // Grid size 6 cols x 4 rows
  const [robotPos, setRobotPos] = useState<{ x: number; y: number }>({ x: 0, y: 1 });
  const [sequence, setSequence] = useState<CommandBlock[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [collectedStars, setCollectedStars] = useState<number[]>([]);
  const [fuel, setFuel] = useState(100);

  // Grid obstacles & targets
  const obstacles = [
    { x: 1, y: 2, label: 'Warning: High Gravity' },
    { x: 3, y: 0, label: 'Warning: High Gravity' },
  ];
  const starPositions = [{ id: 1, x: 2, y: 1 }];
  const targetPos = { x: 5, y: 2 };

  const commandOptions: CommandBlock[] = [
    { id: 'c-up', type: 'UP', label: 'ARRIBA', code: 'Code: 01', icon: 'arrow_upward' },
    { id: 'c-down', type: 'DOWN', label: 'ABAJO', code: 'Code: 02', icon: 'arrow_downward' },
    { id: 'c-left', type: 'LEFT', label: 'IZQUIERDA', code: 'Code: 03', icon: 'arrow_back' },
    { id: 'c-right', type: 'RIGHT', label: 'DERECHA', code: 'Code: 04', icon: 'arrow_forward' },
  ];

  const handleAddCommand = (cmd: CommandBlock) => {
    if (isRunning) return;
    if (sequence.length >= 8) return;
    if (soundEnabled) playSoundEffect('click');
    setSequence((prev) => [...prev, { ...cmd, id: `${cmd.type}-${Date.now()}` }]);
    setFuel((prev) => Math.max(10, prev - 10));
  };

  const handleRemoveCommand = (index: number) => {
    if (isRunning) return;
    if (soundEnabled) playSoundEffect('click');
    setSequence((prev) => prev.filter((_, i) => i !== index));
    setFuel((prev) => Math.min(100, prev + 10));
  };

  const handleReset = () => {
    if (soundEnabled) playSoundEffect('click');
    setRobotPos({ x: 0, y: 1 });
    setSequence([]);
    setCollectedStars([]);
    setIsRunning(false);
    setFuel(100);
  };

  const handleRunCode = async () => {
    if (sequence.length === 0 || isRunning) return;
    setIsRunning(true);
    if (soundEnabled) playSoundEffect('launch');

    let currentX = 0;
    let currentY = 1;

    for (let i = 0; i < sequence.length; i++) {
      const step = sequence[i];
      await new Promise((resolve) => setTimeout(resolve, 600));

      if (step.type === 'UP') currentY = Math.max(0, currentY - 1);
      if (step.type === 'DOWN') currentY = Math.min(3, currentY + 1);
      if (step.type === 'LEFT') currentX = Math.max(0, currentX - 1);
      if (step.type === 'RIGHT') currentX = Math.min(5, currentX + 1);

      setRobotPos({ x: currentX, y: currentY });

      // Check star pickup
      starPositions.forEach((star) => {
        if (star.x === currentX && star.y === currentY && !collectedStars.includes(star.id)) {
          if (soundEnabled) playSoundEffect('star');
          setCollectedStars((prev) => [...prev, star.id]);
        }
      });

      // Check collision with obstacle
      const hitObstacle = obstacles.some((obs) => obs.x === currentX && obs.y === currentY);
      if (hitObstacle) {
        if (soundEnabled) playSoundEffect('error');
        setIsRunning(false);
        onOpenFeedbackModal(false);
        return;
      }
    }

    // Check target reach
    await new Promise((resolve) => setTimeout(resolve, 400));
    setIsRunning(false);

    if (currentX === targetPos.x && currentY === targetPos.y) {
      if (soundEnabled) playSoundEffect('success');
      onRewardStars(10);
      onOpenFeedbackModal(true);
    } else {
      if (soundEnabled) playSoundEffect('error');
      onOpenFeedbackModal(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in font-['Quicksand',sans-serif]">
      {/* Game Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h2 className="text-3xl md:text-4xl text-[#0038a4] font-extrabold tracking-tight">
            Misión: Construye tu ruta
          </h2>
          <p className="text-base md:text-lg text-[#434653] font-semibold mt-1">
            Ayuda a RoboExplorador a navegar por el espacio esquivando obstáculos.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="bg-white rounded-2xl px-4 py-2 flex items-center gap-2 border-3 border-[#0038a4] shadow-sm">
            <span className="material-symbols-outlined text-[#0038a4] text-xl">location_on</span>
            <span className="font-bold text-[#0038a4] text-xs sm:text-sm">X: 124 | Y: 890</span>
          </div>

          <div className="bg-white rounded-2xl px-4 py-2 flex items-center gap-2 border-3 border-[#0038a4] shadow-sm">
            <span className="material-symbols-outlined text-[#705d00] text-xl">bolt</span>
            <div className="w-24 sm:w-28 h-3.5 bg-[#e2e1eb] rounded-full overflow-hidden p-0.5 border border-[#c4c5d5]">
              <div
                className="bg-[#fcd400] h-full rounded-full transition-all duration-300 shadow-inner"
                style={{ width: `${fuel}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid & Programming Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Space Grid Canvas */}
        <div className="lg:col-span-8 bg-[#faf8ff] cosmic-card rounded-[28px] p-4 md:p-6 aspect-square sm:aspect-video relative overflow-hidden grid-cell border-4 border-[#0038a4] shadow-xl">
          {/* Ambient blur effects */}
          <div className="absolute top-10 right-10 w-28 h-28 bg-[#00691b]/15 rounded-full blur-xl animate-pulse" />
          <div className="absolute bottom-10 left-10 w-36 h-36 bg-[#2a52be]/15 rounded-full blur-xl" />

          {/* Grid Layout 6 x 4 */}
          <div className="grid grid-cols-6 grid-rows-4 gap-2 md:gap-4 w-full h-full relative z-10">
            {Array.from({ length: 24 }).map((_, index) => {
              const col = index % 6;
              const row = Math.floor(index / 6);

              const isRobotHere = robotPos.x === col && robotPos.y === row;
              const isTargetHere = targetPos.x === col && targetPos.y === row;
              const obstacleHere = obstacles.find((o) => o.x === col && o.y === row);
              const starHere = starPositions.find(
                (s) => s.x === col && s.y === row && !collectedStars.includes(s.id)
              );

              return (
                <div
                  key={index}
                  className="rounded-2xl border-2 border-[#0038a4]/15 bg-white/60 flex flex-col items-center justify-center relative p-1 transition-all"
                >
                  {/* Robot Position */}
                  {isRobotHere && (
                    <div className="relative flex flex-col items-center">
                      <img
                        src={ROBO_IMAGE}
                        alt="RoboExplorador"
                        className="w-16 h-16 md:w-20 md:h-20 object-contain drop-shadow-xl animate-bounce z-20"
                      />
                    </div>
                  )}

                  {/* Obstacles */}
                  {obstacleHere && !isRobotHere && (
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 md:w-14 md:h-14 bg-[#eeedf7] rounded-2xl border-2 border-[#747684] flex items-center justify-center rotate-6 shadow-sm">
                        <span className="material-symbols-outlined text-[#747684] text-2xl md:text-3xl">
                          volcano
                        </span>
                      </div>
                      <span className="text-[9px] font-bold text-[#ba1a1a] bg-white px-1 rounded border border-[#ba1a1a] animate-pulse mt-0.5">
                        High Gravity
                      </span>
                    </div>
                  )}

                  {/* Collectible Star */}
                  {starHere && !isRobotHere && (
                    <span className="material-symbols-outlined text-[#fcd400] text-3xl md:text-4xl animate-pulse drop-shadow-md">
                      grade
                    </span>
                  )}

                  {/* Target Base / Treasure Chest */}
                  {isTargetHere && !isRobotHere && (
                    <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center">
                      <div className="absolute inset-0 bg-[#fcd400]/40 rounded-full animate-ping" />
                      <div className="bg-white border-3 border-[#705d00] rounded-full p-2 relative z-10 shadow-md">
                        <span className="material-symbols-outlined text-[#705d00] text-2xl md:text-3xl">
                          inventory_2
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Programming Sidebar Panel */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          {/* Robo Guidance Bubble with speech pointer */}
          <div className="relative bg-[#2a52be] text-white p-5 rounded-[24px] border-4 border-white/60 shadow-xl">
            <div className="hidden lg:block absolute -left-3 top-6 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-12 border-r-[#2a52be]" />
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-3xl text-[#fcd400] shrink-0">
                chat_bubble
              </span>
              <p className="font-bold text-sm sm:text-base leading-snug text-white">
                ¡El cinturón de asteroides es peligroso! Programa mi ruta con las flechas para
                esquivar los obstáculos y llegar a la base secreta.
              </p>
            </div>
          </div>

          {/* Instruction Command Cards */}
          <div className="bg-white cosmic-card rounded-[28px] p-5 flex flex-col gap-4 border-4 border-[#0038a4] shadow-lg">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-[#0038a4] text-base sm:text-lg flex items-center gap-2">
                <span className="material-symbols-outlined text-xl">drag_pan</span>
                Arrastra tus flechas
              </h3>
              <button
                onClick={handleReset}
                className="text-xs font-bold text-[#434653] hover:text-[#0038a4] flex items-center gap-1 cursor-pointer bg-[#eeedf7] px-2.5 py-1 rounded-full border border-[#c4c5d5] transition-colors"
                title="Reiniciar ruta"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Reiniciar
              </button>
            </div>

            {/* Command Directional Buttons */}
            <div className="grid grid-cols-2 gap-3">
              {commandOptions.map((cmd) => (
                <button
                  key={cmd.id}
                  onClick={() => handleAddCommand(cmd)}
                  disabled={isRunning}
                  className="min-h-[72px] bg-[#eeedf7] hover:bg-[#e2e1eb] text-[#0038a4] active:scale-95 flex flex-col items-center justify-center p-3 rounded-2xl border-3 border-[#0038a4] group cursor-pointer transition-all disabled:opacity-50 shadow-sm"
                  id={`btn-cmd-${cmd.type}`}
                >
                  <span className="material-symbols-outlined text-[#0038a4] text-3xl group-hover:scale-125 transition-transform">
                    {cmd.icon}
                  </span>
                  <span className="font-extrabold text-xs mt-0.5 text-center tracking-wide">
                    {cmd.label}
                    <span className="block text-[10px] text-[#434653] font-semibold">{cmd.code}</span>
                  </span>
                </button>
              ))}
            </div>

            {/* Sequence Drop Zone */}
            <div className="mt-1 space-y-2">
              <div className="flex justify-between text-xs font-bold text-[#434653]">
                <span>Fuel Remaining:</span>
                <span className="text-[#0038a4]">{fuel}%</span>
              </div>
              <p className="font-bold text-xs text-[#0038a4]">
                Tu secuencia: ({sequence.length}/8)
              </p>
              <div className="drop-zone flex items-center p-2.5 gap-2 bg-[#f3f3fc] overflow-x-auto min-h-[72px] rounded-2xl border-2 border-dashed border-[#747684]">
                {sequence.map((cmd, idx) => (
                  <div
                    key={cmd.id}
                    onClick={() => handleRemoveCommand(idx)}
                    className="w-12 h-12 bg-[#2a52be] text-white rounded-2xl flex items-center justify-center shadow-md relative shrink-0 cursor-pointer hover:bg-[#ba1a1a] transition-colors group"
                    title="Toca para borrar"
                  >
                    <span className="material-symbols-outlined text-2xl">{cmd.icon}</span>
                    <Trash2 className="w-4 h-4 absolute -top-1 -right-1 bg-[#ba1a1a] text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                ))}
                {sequence.length < 8 && (
                  <div className="w-12 h-12 border-2 border-dashed border-[#747684] rounded-2xl flex items-center justify-center opacity-40 shrink-0 text-[#0038a4]">
                    <Plus className="w-6 h-6" />
                  </div>
                )}
              </div>
            </div>

            {/* Blast Off Execution Button */}
            <button
              onClick={handleRunCode}
              disabled={sequence.length === 0 || isRunning}
              className={`cosmic-btn-tertiary py-4 rounded-full font-bold text-lg flex items-center justify-center gap-3 cursor-pointer shadow-xl transition-all ${
                isRunning
                  ? 'bg-[#fcd400] text-[#6e5c00] cursor-wait'
                  : sequence.length > 0
                  ? 'bg-[#00691b] hover:bg-[#004e11] text-white'
                  : 'bg-[#c4c5d5] text-[#747684] cursor-not-allowed border-none shadow-none'
              }`}
              id="btn-despegue"
            >
              <Rocket className={`w-7 h-7 ${isRunning ? 'animate-bounce' : ''}`} />
              <span className="uppercase tracking-wide">{isRunning ? '¡NAVEGANDO...!' : '¡DESPEGUE!'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
