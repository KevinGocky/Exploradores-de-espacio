import React from 'react';
import { UserProfile, ViewMode } from '../types';
import { playSoundEffect } from '../data/mockData';
import { Star, Menu, Volume2, VolumeX, Moon, Sun, Award } from 'lucide-react';

interface NavbarProps {
  user: UserProfile;
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onToggleMobileSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  onNavigate,
  isDarkMode,
  onToggleDarkMode,
  soundEnabled,
  onToggleSound,
  onToggleMobileSidebar,
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 h-20 z-50 flex justify-between items-center px-4 md:px-8 bg-surface dark:bg-surface-dim shadow-md border-b-4 border-primary transition-colors">
      <div className="flex items-center gap-3">
        {/* Mobile Sidebar Toggle Button */}
        <button
          onClick={() => {
            if (soundEnabled) playSoundEffect('click');
            onToggleMobileSidebar();
          }}
          className="md:hidden p-2 rounded-xl text-primary hover:bg-surface-container active:scale-95 transition-transform"
          aria-label="Abrir menú"
          id="mobile-menu-btn"
        >
          <Menu className="w-7 h-7" />
        </button>

        {/* Title / Logo */}
        <div
          onClick={() => {
            if (soundEnabled) playSoundEffect('click');
            onNavigate('home');
          }}
          className="cursor-pointer group flex items-center gap-2"
          id="brand-logo"
        >
          <span className="material-symbols-outlined text-primary text-3xl group-hover:rotate-12 transition-transform">
            rocket
          </span>
          <span className="font-display-xl text-2xl md:text-3xl text-primary font-bold tracking-tight">
            Exploradores del Espacio
          </span>
        </div>
      </div>

      {/* Right Stats & Action Controls */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Star counter badge */}
        <div
          onClick={() => {
            if (soundEnabled) playSoundEffect('star');
            onNavigate('rewards');
          }}
          className="flex items-center bg-secondary-container text-on-secondary-container px-3 md:px-4 py-1.5 rounded-full border-2 border-secondary shadow-sm cursor-pointer hover:scale-105 active:translate-y-0.5 transition-all"
          title="Ver tus estrellas y recompensas"
          id="nav-star-counter"
        >
          <Star className="w-5 h-5 text-secondary fill-secondary mr-1.5 animate-pulse" />
          <span className="font-label-bold font-bold text-sm md:text-base">
            {user.stars.toLocaleString()}
          </span>
        </div>

        {/* Level indicator */}
        <div
          onClick={() => {
            if (soundEnabled) playSoundEffect('click');
            onNavigate('passport');
          }}
          className="hidden sm:flex items-center gap-1.5 bg-surface-container-low px-3 py-1.5 rounded-full border-2 border-outline-variant text-primary font-label-bold text-xs md:text-sm cursor-pointer hover:bg-surface-container transition-colors"
          id="nav-level-badge"
        >
          <Award className="w-4 h-4 text-secondary" />
          <span>Nivel {user.level}</span>
        </div>

        {/* Sound toggle */}
        <button
          onClick={() => {
            onToggleSound();
          }}
          className="p-2 rounded-full text-primary hover:bg-surface-container-high transition-transform active:scale-95"
          title={soundEnabled ? 'Desactivar sonidos' : 'Activar sonidos'}
          id="sound-toggle-btn"
        >
          {soundEnabled ? (
            <Volume2 className="w-6 h-6" />
          ) : (
            <VolumeX className="w-6 h-6 opacity-50" />
          )}
        </button>

        {/* Theme toggle */}
        <button
          onClick={() => {
            if (soundEnabled) playSoundEffect('click');
            onToggleDarkMode();
          }}
          className="p-2 rounded-full text-primary hover:bg-surface-container-high transition-transform active:scale-95"
          title={isDarkMode ? 'Modo Día' : 'Modo Noche Cósmico'}
          id="theme-toggle-btn"
        >
          {isDarkMode ? (
            <Sun className="w-6 h-6 text-yellow-400" />
          ) : (
            <Moon className="w-6 h-6" />
          )}
        </button>

        {/* User profile avatar link */}
        <div
          onClick={() => {
            if (soundEnabled) playSoundEffect('click');
            onNavigate('passport');
          }}
          className="flex items-center gap-2 bg-surface-container-low px-2 md:px-3 py-1 rounded-full border-2 border-outline-variant cursor-pointer hover:border-primary transition-all"
          title="Ver mi Pasaporte"
          id="nav-profile-link"
        >
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="w-8 h-8 md:w-9 md:h-9 rounded-full border-2 border-secondary object-cover"
          />
          <span className="hidden lg:inline font-label-bold text-sm text-on-surface">
            {user.name}
          </span>
        </div>
      </div>
    </header>
  );
};
