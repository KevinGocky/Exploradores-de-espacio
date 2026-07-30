import React from 'react';
import { UserProfile } from '../../types';
import { playSoundEffect, ROBO_IMAGE } from '../../data/mockData';
import { BookOpen, Award, Star, Clock, Globe, ShieldCheck, QrCode } from 'lucide-react';

interface PassportViewProps {
  user: UserProfile;
  soundEnabled: boolean;
}

export const PassportView: React.FC<PassportViewProps> = ({ user, soundEnabled }) => {
  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="font-display-xl text-3xl md:text-4xl text-primary font-bold flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-secondary" /> Pasaporte Galáctico Oficial
          </h2>
          <p className="font-body-lg text-on-surface-variant font-medium">
            Documento de Identificación de la Federación Espacial Intergaláctica.
          </p>
        </div>
      </div>

      {/* Main Holographic Passport Card */}
      <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-950 text-white rounded-3xl p-6 md:p-8 border-4 border-yellow-400 shadow-2xl relative overflow-hidden space-y-6">
        {/* Decorative background watermark */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" />

        {/* Passport Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/20 pb-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-10 h-10 text-yellow-400" />
            <div>
              <h3 className="font-display-xl text-xl md:text-2xl font-bold tracking-wider uppercase text-yellow-300">
                FEDERACIÓN GALÁCTICA
              </h3>
              <p className="text-xs text-indigo-200">PASAPORTE DE EXPLORADOR ESTELAR</p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-xl border border-white/20">
            <QrCode className="w-6 h-6 text-yellow-400" />
            <span className="font-mono text-xs text-yellow-300 font-bold">{user.idGalactico}</span>
          </div>
        </div>

        {/* Cadete Profile & Details */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4 flex flex-col items-center text-center">
            <div className="relative">
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="w-36 h-36 rounded-2xl border-4 border-yellow-400 object-cover shadow-2xl"
              />
              <div className="absolute -bottom-2 right-0 bg-yellow-400 text-slate-950 px-2.5 py-0.5 rounded-lg font-bold text-xs uppercase shadow">
                VERIFICADO
              </div>
            </div>
            <h4 className="font-display-xl text-2xl font-bold mt-3 text-white">
              Explorador {user.name}
            </h4>
            <span className="text-xs bg-yellow-400/20 text-yellow-300 px-3 py-0.5 rounded-full border border-yellow-400/40 font-bold mt-1">
              {user.rank}
            </span>
          </div>

          <div className="md:col-span-8 space-y-4 bg-white/5 p-5 rounded-2xl border border-white/10 backdrop-blur-xs">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-xs text-indigo-300 font-bold uppercase block">
                  Nivel de Exploración
                </span>
                <span className="font-bold text-lg text-white">Nivel {user.level}</span>
              </div>
              <div>
                <span className="text-xs text-indigo-300 font-bold uppercase block">
                  Estrellas Totales
                </span>
                <span className="font-bold text-lg text-yellow-300 flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-300" /> {user.stars}
                </span>
              </div>
              <div>
                <span className="text-xs text-indigo-300 font-bold uppercase block">
                  Tiempo de Vuelo
                </span>
                <span className="font-bold text-sm text-white flex items-center gap-1">
                  <Clock className="w-4 h-4 text-indigo-300" /> {user.flightTimeHours}h{' '}
                  {user.flightTimeMinutes}m
                </span>
              </div>
              <div>
                <span className="text-xs text-indigo-300 font-bold uppercase block">
                  Planetas Visitados
                </span>
                <span className="font-bold text-sm text-white flex items-center gap-1">
                  <Globe className="w-4 h-4 text-indigo-300" /> {user.planetsVisited} Planetas
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center gap-3">
              <img
                src={ROBO_IMAGE}
                alt="Robo"
                className="w-10 h-10 object-contain p-0.5 bg-white/10 rounded-full"
              />
              <p className="text-xs text-indigo-200 italic">
                "Este pasaporte certifica la valentía del Cadete {user.name} en el cosmos."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
