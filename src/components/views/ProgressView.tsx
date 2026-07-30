import React from 'react';
import { UserProfile } from '../../types';
import { BarChart3, Clock, Globe, Award, Sparkles, CheckCircle2 } from 'lucide-react';

interface ProgressViewProps {
  user: UserProfile;
}

export const ProgressView: React.FC<ProgressViewProps> = ({ user }) => {
  const skills = [
    { name: 'Lógica de Programación (Rutas)', percent: 90, color: 'bg-primary' },
    { name: 'Orientación Espacial', percent: 85, color: 'bg-secondary' },
    { name: 'Resolución de Acertijos', percent: 78, color: 'bg-tertiary' },
    { name: 'Conocimiento del Sistema Solar', percent: 92, color: 'bg-green-500' },
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      <div>
        <h2 className="font-display-xl text-3xl md:text-4xl text-primary font-bold flex items-center gap-2">
          <BarChart3 className="w-8 h-8 text-secondary" /> Estadísticas & Progreso
        </h2>
        <p className="font-body-lg text-on-surface-variant font-medium">
          Métricas de vuelo y habilidades de aprendizaje alcanzadas.
        </p>
      </div>

      {/* Top Stat Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-surface-container-lowest p-5 rounded-3xl border-4 border-primary shadow-lg flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary-container text-white flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-on-surface-variant font-bold block">
              Tiempo en Misión
            </span>
            <span className="font-display-xl text-2xl font-bold text-primary">
              {user.flightTimeHours}h {user.flightTimeMinutes}m
            </span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-5 rounded-3xl border-4 border-primary shadow-lg flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
            <Globe className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-on-surface-variant font-bold block">
              Planetas Explordos
            </span>
            <span className="font-display-xl text-2xl font-bold text-primary">
              {user.planetsVisited} de 8
            </span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-5 rounded-3xl border-4 border-primary shadow-lg flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-tertiary-container text-white flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-on-surface-variant font-bold block">Logros Totales</span>
            <span className="font-display-xl text-2xl font-bold text-primary">
              {user.achievementsUnlocked} / {user.totalAchievements}
            </span>
          </div>
        </div>
      </div>

      {/* Skill Mastery Progress */}
      <div className="bg-white cosmic-card rounded-3xl p-6 border-4 border-primary shadow-xl space-y-5">
        <h3 className="font-display-xl text-2xl font-bold text-primary flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-secondary" /> Dominio de Habilidades
        </h3>

        <div className="space-y-4">
          {skills.map((s) => (
            <div key={s.name} className="space-y-1.5">
              <div className="flex justify-between items-center text-sm font-bold">
                <span className="text-on-surface">{s.name}</span>
                <span className="text-primary">{s.percent}%</span>
              </div>
              <div className="w-full h-4 bg-surface-container rounded-full overflow-hidden border border-outline-variant">
                <div
                  className={`h-full ${s.color} rounded-full transition-all duration-1000`}
                  style={{ width: `${s.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
