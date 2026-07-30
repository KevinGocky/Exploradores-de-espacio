import React, { useState, useEffect } from 'react';
import {
  ViewMode,
  ActivitySubmenu,
  UserProfile,
  Mission,
  Medal,
  Sticker,
  MissionEvidence,
} from './types';
import {
  INITIAL_USER,
  INITIAL_MISSIONS,
  INITIAL_MEDALS,
  INITIAL_STICKERS,
  INITIAL_EVIDENCES,
  playSoundEffect,
} from './data/mockData';

import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';

import { HomeView } from './components/views/HomeView';
import { ProblemView } from './components/views/ProblemView';
import { MissionsView } from './components/views/MissionsView';
import { CodingGameView } from './components/views/CodingGameView';
import { LocateObjectsView } from './components/views/LocateObjectsView';
import { ActivitiesView } from './components/views/ActivitiesView';
import { PassportView } from './components/views/PassportView';
import { RewardsView } from './components/views/RewardsView';
import { EvidenceView } from './components/views/EvidenceView';
import { ProgressView } from './components/views/ProgressView';
import { RoboChatView } from './components/views/RoboChatView';
import { SettingsView } from './components/views/SettingsView';

import { FeedbackModal } from './components/FeedbackModal';

export function App() {
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [activitySubmenu, setActivitySubmenu] = useState<ActivitySubmenu>('stories');

  const [missions, setMissions] = useState<Mission[]>(INITIAL_MISSIONS);
  const [medals, setMedals] = useState<Medal[]>(INITIAL_MEDALS);
  const [stickers, setStickers] = useState<Sticker[]>(INITIAL_STICKERS);
  const [evidences, setEvidences] = useState<MissionEvidence[]>(INITIAL_EVIDENCES);

  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  const [feedbackModal, setFeedbackModal] = useState<{ open: boolean; success: boolean }>({
    open: false,
    success: true,
  });

  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);

  // Apply dark mode class to html element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleNavigate = (view: ViewMode, submenu?: ActivitySubmenu) => {
    setCurrentView(view);
    if (submenu) {
      setActivitySubmenu(submenu);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRewardStars = (stars: number) => {
    setUser((prev) => {
      const newStars = prev.stars + stars;
      const newCrystals = prev.energyCrystals + stars * 10;
      return {
        ...prev,
        stars: newStars,
        energyCrystals: newCrystals,
        progressPercent: Math.min(100, prev.progressPercent + 2),
      };
    });
  };

  const handleAddEvidence = (
    notes: string,
    type: 'photo' | 'video' | 'worksheet' | 'note' = 'note',
    mediaUrl?: string,
    familyComment?: string,
    worksheetData?: any
  ) => {
    const titleMap = {
      photo: '📷 Fotografía de Misión Espacial',
      video: '🎥 Video Corto de Recorrido',
      worksheet: '📄 Ficha Digital Completada',
      note: 'Observación del Cadete',
    };

    const iconMap = {
      photo: 'photo_camera',
      video: 'videocam',
      worksheet: 'assignment_turned_in',
      note: 'edit_note',
    };

    const newEvidence: MissionEvidence = {
      id: `ev-${Date.now()}`,
      missionTitle: titleMap[type] || 'Evidencia Familiar',
      date: new Date().toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      starsEarned: 5,
      notes: notes || 'Evidencia guardada en el Registro Cósmico.',
      badgeIcon: iconMap[type] || 'stars',
      type,
      mediaUrl,
      familyComment,
      worksheetData,
    };
    setEvidences((prev) => [newEvidence, ...prev]);
    handleRewardStars(5);
  };

  const handleUpdateUser = (updated: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...updated }));
  };

  const handleCompleteMission = (missionId: string) => {
    setMissions((prev) =>
      prev.map((m) => (m.id === missionId ? { ...m, completed: true } : m))
    );
  };

  const handleResetProgress = () => {
    setUser(INITIAL_USER);
    setMissions(INITIAL_MISSIONS);
    setEvidences(INITIAL_EVIDENCES);
    setCurrentView('home');
  };

  return (
    <div className="min-h-screen bg-surface dark:bg-surface-dim text-on-surface transition-colors flex flex-col">
      {/* Top Navbar */}
      <Navbar
        user={user}
        currentView={currentView}
        onNavigate={handleNavigate}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
        onToggleMobileSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)}
      />

      {/* Main Layout Container */}
      <div className="flex-1 flex pt-20">
        {/* Sidebar Menu */}
        <Sidebar
          user={user}
          currentView={currentView}
          activitySubmenu={activitySubmenu}
          onNavigate={handleNavigate}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
          soundEnabled={soundEnabled}
        />

        {/* Main Content Area */}
        <main className="flex-1 md:ml-64 p-4 md:p-8 max-w-7xl mx-auto w-full min-h-[calc(100vh-80px)] overflow-x-hidden">
          {currentView === 'home' && (
            <HomeView
              user={user}
              missions={missions}
              onNavigate={handleNavigate}
              onSelectMission={(m) => setSelectedMission(m)}
              soundEnabled={soundEnabled}
            />
          )}

          {currentView === 'problem' && (
            <ProblemView
              user={user}
              onRewardStars={handleRewardStars}
              soundEnabled={soundEnabled}
            />
          )}

          {currentView === 'missions' && (
            <MissionsView
              missions={missions}
              onNavigate={handleNavigate}
              onSelectMission={(m) => setSelectedMission(m)}
              soundEnabled={soundEnabled}
            />
          )}

          {currentView === 'coding-game' && (
            <CodingGameView
              user={user}
              onRewardStars={handleRewardStars}
              onOpenFeedbackModal={(success) => setFeedbackModal({ open: true, success })}
              soundEnabled={soundEnabled}
            />
          )}

          {currentView === 'locate-objects' && (
            <LocateObjectsView
              user={user}
              onRewardStars={handleRewardStars}
              onCompleteMission={handleCompleteMission}
              onNavigateBack={() => handleNavigate('missions')}
              soundEnabled={soundEnabled}
            />
          )}

          {currentView === 'activities' && (
            <ActivitiesView
              user={user}
              activeSubmenu={activitySubmenu}
              onSubmenuChange={(sub) => setActivitySubmenu(sub)}
              onRewardStars={handleRewardStars}
              soundEnabled={soundEnabled}
            />
          )}

          {currentView === 'passport' && (
            <PassportView user={user} soundEnabled={soundEnabled} />
          )}

          {currentView === 'rewards' && (
            <RewardsView
              user={user}
              medals={medals}
              stickers={stickers}
              soundEnabled={soundEnabled}
            />
          )}

          {currentView === 'evidence' && (
            <EvidenceView
              user={user}
              evidences={evidences}
              onAddEvidence={handleAddEvidence}
              soundEnabled={soundEnabled}
            />
          )}

          {currentView === 'progress' && <ProgressView user={user} />}

          {currentView === 'chat' && (
            <RoboChatView user={user} soundEnabled={soundEnabled} />
          )}

          {currentView === 'settings' && (
            <SettingsView
              user={user}
              onUpdateUser={handleUpdateUser}
              isDarkMode={isDarkMode}
              onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
              soundEnabled={soundEnabled}
              onToggleSound={() => setSoundEnabled(!soundEnabled)}
              onResetProgress={handleResetProgress}
            />
          )}
        </main>
      </div>

      {/* Selected Mission Modal */}
      {selectedMission && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl p-6 md:p-8 border-4 border-primary shadow-2xl max-w-lg w-full text-center space-y-4">
            <h3 className="font-display-xl text-2xl font-bold text-primary">
              {selectedMission.title}
            </h3>
            <p className="text-sm text-on-surface-variant font-medium">
              {selectedMission.description}
            </p>
            <div className="flex justify-center gap-3">
              <span className="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full text-xs font-bold">
                Nivel {selectedMission.level}
              </span>
              <span className="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold">
                +{selectedMission.starsReward} Estrellas
              </span>
            </div>
            <div className="pt-2 flex gap-3">
              <button
                onClick={() => {
                  const m = selectedMission;
                  setSelectedMission(null);
                  if (m.id === 'm3' || m.title.toLowerCase().includes('ubica')) {
                    handleNavigate('locate-objects');
                  } else if (m.isSpecialCodeGame) {
                    handleNavigate('coding-game');
                  } else {
                    handleNavigate('locate-objects');
                  }
                }}
                className="w-full py-3 bg-secondary-container hover:bg-secondary text-on-secondary-container font-bold rounded-full cursor-pointer shadow-md"
              >
                ¡Iniciar Misión!
              </button>
              <button
                onClick={() => setSelectedMission(null)}
                className="w-full py-3 bg-gray-200 text-gray-700 font-bold rounded-full hover:bg-gray-300 cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Feedback Modal */}
      {feedbackModal.open && (
        <FeedbackModal
          success={feedbackModal.success}
          onClose={() => setFeedbackModal({ open: false, success: true })}
          onRetry={() => {
            setFeedbackModal({ open: false, success: false });
          }}
          soundEnabled={soundEnabled}
        />
      )}
    </div>
  );
}
export default App;
