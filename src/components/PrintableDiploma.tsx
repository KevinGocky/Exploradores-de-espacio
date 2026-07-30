import React from 'react';
import { UserProfile } from '../types';
import { playSoundEffect } from '../data/mockData';
import { Award, Printer, X, Sparkles, Star } from 'lucide-react';

interface PrintableDiplomaProps {
  user: UserProfile;
  onClose: () => void;
  soundEnabled: boolean;
}

export const PrintableDiploma: React.FC<PrintableDiplomaProps> = ({
  user,
  onClose,
  soundEnabled,
}) => {
  const handlePrint = () => {
    if (soundEnabled) playSoundEffect('click');
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl p-6 md:p-10 border-8 border-yellow-400 shadow-2xl max-w-3xl w-full relative space-y-6 print:border-4 print:shadow-none print:p-8">
        {/* Close Button (Hidden when printing) */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-500 hover:text-black rounded-full hover:bg-gray-100 print:hidden cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Certificate Border & Header */}
        <div className="border-4 border-dashed border-yellow-500 p-6 md:p-8 rounded-2xl text-center space-y-6 bg-amber-50/50">
          <div className="flex justify-center items-center gap-2">
            <Award className="w-12 h-12 text-yellow-600" />
            <Sparkles className="w-8 h-8 text-yellow-500" />
          </div>

          <div>
            <h1 className="font-display-xl text-2xl md:text-4xl font-bold text-amber-900 tracking-wider uppercase">
              DIPLOMA DE HONOR GALÁCTICO
            </h1>
            <p className="text-xs md:text-sm font-bold text-amber-700 tracking-widest mt-1">
              CONCEDIDO POR LA FEDERACIÓN DE EXPLORADORES DEL ESPACIO
            </p>
          </div>

          <p className="text-sm md:text-base font-medium text-gray-700">
            Se otorga con gran honor y orgullo el presente reconocimiento a:
          </p>

          <div className="border-b-4 border-amber-600 pb-2 inline-block px-8">
            <h2 className="font-display-xl text-3xl md:text-5xl font-bold text-amber-950">
              Cadete {user.name}
            </h2>
          </div>

          <p className="text-xs md:text-sm text-gray-700 max-w-xl mx-auto leading-relaxed">
            Por haber completado con valentía, inteligencia y perseverancia las misiones espaciales
            de programación de rutas, acertijos galácticos y exploración de planetas en el
            nivel {user.level}.
          </p>

          {/* Stats Summary */}
          <div className="flex justify-center gap-6 pt-2">
            <div className="flex items-center gap-1 font-bold text-amber-800 text-sm">
              <Star className="w-5 h-5 fill-yellow-500 text-yellow-600" />
              <span>{user.stars} Estrellas Ganadas</span>
            </div>
            <div className="flex items-center gap-1 font-bold text-amber-800 text-sm">
              <Award className="w-5 h-5 text-amber-600" />
              <span>{user.medals} Medallas de Valor</span>
            </div>
          </div>

          {/* Official Signatures */}
          <div className="pt-8 grid grid-cols-2 gap-8 max-w-md mx-auto border-t border-amber-300">
            <div className="text-center">
              <div className="font-display-xl text-lg text-amber-900 font-bold italic">
                RoboExplorador 🤖
              </div>
              <p className="text-[10px] text-amber-700 font-bold uppercase mt-1">
                Guía Robótico de Vuelo
              </p>
            </div>
            <div className="text-center">
              <div className="font-display-xl text-lg text-amber-900 font-bold italic">
                Comandante Estelar
              </div>
              <p className="text-[10px] text-amber-700 font-bold uppercase mt-1">
                Comando Central Espacial
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4 print:hidden">
          <button
            onClick={handlePrint}
            className="px-6 py-3 bg-primary hover:bg-primary-container text-white font-bold rounded-full flex items-center gap-2 cursor-pointer shadow-lg transition-all"
          >
            <Printer className="w-5 h-5" /> Imprimir / Descargar Diploma
          </button>
        </div>
      </div>
    </div>
  );
};
