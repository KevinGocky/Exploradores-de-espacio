import React, { useState } from 'react';
import { ViewMode, ActivitySubmenu, UserProfile } from '../types';
import { playSoundEffect, ROBO_IMAGE } from '../data/mockData';
import {
  Home,
  HelpCircle,
  Rocket,
  Sparkles,
  BookOpen,
  Award,
  FileText,
  BarChart3,
  MessageSquare,
  Settings,
  ChevronDown,
  ChevronUp,
  Bot,
} from 'lucide-react';

interface SidebarProps {
  user: UserProfile;
  currentView: ViewMode;
  activitySubmenu: ActivitySubmenu;
  onNavigate: (view: ViewMode, submenu?: ActivitySubmenu) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  soundEnabled: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  user,
  currentView,
  activitySubmenu,
  onNavigate,
  mobileOpen,
  onCloseMobile,
  soundEnabled,
}) => {
  const [activitiesExpanded, setActivitiesExpanded] = useState(true);

  const handleItemClick = (view: ViewMode, submenu?: ActivitySubmenu) => {
    if (soundEnabled) playSoundEffect('click');
    onNavigate(view, submenu);
    onCloseMobile();
  };

  const navItems = [
    { id: 'home' as ViewMode, label: 'Inicio', icon: Home, symbol: 'home' },
    { id: 'problem' as ViewMode, label: 'Problema', icon: HelpCircle, symbol: 'extension' },
    { id: 'missions' as ViewMode, label: 'Misiones', icon: Rocket, symbol: 'rocket_launch' },
  ];

  const secondaryNavItems = [
    { id: 'passport' as ViewMode, label: 'Pasaporte', icon: BookOpen, symbol: 'import_contacts' },
    { id: 'rewards' as ViewMode, label: 'Recompensas', icon: Award, symbol: 'military_tech' },
    { id: 'evidence' as ViewMode, label: 'Evidencias', icon: FileText, symbol: 'description' },
    { id: 'progress' as ViewMode, label: 'Progreso', icon: BarChart3, symbol: 'auto_graph' },
    { id: 'chat' as ViewMode, label: 'RoboChat IA', icon: MessageSquare, symbol: 'chat_bubble' },
    { id: 'settings' as ViewMode, label: 'Configuración', icon: Settings, symbol: 'settings' },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full py-4 px-3">
      {/* User profile compact banner */}
      <div className="px-3 py-3 mb-4 bg-surface-container-lowest dark:bg-surface-container rounded-2xl border-2 border-primary-container shadow-sm flex items-center gap-3">
        <img
          src={user.avatarUrl}
          alt={user.name}
          className="w-12 h-12 rounded-full border-2 border-primary object-cover shrink-0"
        />
        <div className="overflow-hidden">
          <h3 className="font-label-bold font-bold text-primary truncate text-base">
            Explorador {user.name}
          </h3>
          <p className="text-xs font-bold text-on-surface-variant opacity-80 truncate">
            {user.rank}
          </p>
        </div>
      </div>

      {/* Nav List */}
      <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
        {/* Main top items */}
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-label-bold text-sm text-left ${
                isActive
                  ? 'bg-primary-container text-on-primary-container border-b-4 border-on-primary-fixed-variant translate-y-0.5 shadow-md'
                  : 'text-on-surface-variant hover:bg-primary-fixed-dim hover:text-on-primary-fixed border-b-4 border-transparent'
              }`}
              id={`nav-item-${item.id}`}
            >
              <span className="material-symbols-outlined text-2xl">{item.symbol}</span>
              <span>{item.label}</span>
            </button>
          );
        })}

        {/* Activities Item with Expandable Submenu */}
        <div className="space-y-1">
          <button
            onClick={() => {
              if (currentView !== 'activities') {
                handleItemClick('activities', activitySubmenu);
              }
              setActivitiesExpanded(!activitiesExpanded);
            }}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all font-label-bold text-sm text-left ${
              currentView === 'activities'
                ? 'bg-secondary-container text-on-secondary-container border-b-4 border-secondary translate-y-0.5 shadow-md'
                : 'text-on-surface-variant hover:bg-primary-fixed-dim hover:text-on-primary-fixed border-b-4 border-transparent'
            }`}
            id="nav-item-activities"
          >
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6" />
              <span>Actividades</span>
            </div>
            {activitiesExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>

          {/* Submenus */}
          {activitiesExpanded && (
            <div className="ml-5 pl-3 border-l-2 border-primary-container space-y-1 py-1">
              <button
                onClick={() => handleItemClick('activities', 'stories')}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  currentView === 'activities' && activitySubmenu === 'stories'
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
                id="submenu-stories"
              >
                📖 Cuentos Cósmicos
              </button>

              <button
                onClick={() => handleItemClick('activities', 'quiz')}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  currentView === 'activities' && activitySubmenu === 'quiz'
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
                id="submenu-quiz"
              >
                ❓ Trivia Galáctica
              </button>

              <button
                onClick={() => handleItemClick('activities', 'planet-lab')}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  currentView === 'activities' && activitySubmenu === 'planet-lab'
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
                id="submenu-planet-lab"
              >
                🪐 Lab de Planetas
              </button>
            </div>
          )}
        </div>

        {/* Secondary Navigation items */}
        {secondaryNavItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-label-bold text-sm text-left ${
                isActive
                  ? 'bg-primary-container text-on-primary-container border-b-4 border-on-primary-fixed-variant translate-y-0.5 shadow-md'
                  : 'text-on-surface-variant hover:bg-primary-fixed-dim hover:text-on-primary-fixed border-b-4 border-transparent'
              }`}
              id={`nav-item-${item.id}`}
            >
              <span className="material-symbols-outlined text-2xl">{item.symbol}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Bottom Robo Companion Badge */}
      <div
        onClick={() => handleItemClick('chat')}
        className="mt-auto pt-3 border-t border-outline-variant flex items-center gap-3 p-2 bg-surface-container hover:bg-surface-container-high rounded-2xl cursor-pointer transition-colors"
        title="Hablar con RoboExplorador"
        id="sidebar-robo-companion"
      >
        <img
          src={ROBO_IMAGE}
          alt="RoboExplorador"
          className="w-11 h-11 rounded-full border-2 border-primary object-contain p-0.5 bg-white"
        />
        <div className="flex-1 overflow-hidden">
          <p className="font-label-bold text-xs font-bold text-primary flex items-center gap-1">
            <Bot className="w-3.5 h-3.5" /> RoboExplorador
          </p>
          <p className="text-[11px] text-on-surface-variant truncate">¡Hazme una pregunta!</p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden md:block fixed left-0 top-20 bottom-0 w-64 bg-surface-container dark:bg-surface-container-high border-r-4 border-primary shadow-lg z-40 overflow-hidden">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative w-72 max-w-[80vw] bg-surface-container dark:bg-surface-container-high h-full shadow-2xl border-r-4 border-primary overflow-hidden z-10">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};
