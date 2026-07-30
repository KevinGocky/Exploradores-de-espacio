import React, { useState } from 'react';
import { ActivitySubmenu, CosmicStory, QuizQuestion, UserProfile } from '../../types';
import { playSoundEffect, ROBO_IMAGE } from '../../data/mockData';
import { Sparkles, BookOpen, HelpCircle, Globe, RefreshCw, Send, CheckCircle2, XCircle } from 'lucide-react';

interface ActivitiesViewProps {
  user: UserProfile;
  activeSubmenu: ActivitySubmenu;
  onSubmenuChange: (submenu: ActivitySubmenu) => void;
  onRewardStars: (stars: number) => void;
  soundEnabled: boolean;
}

export const ActivitiesView: React.FC<ActivitiesViewProps> = ({
  activeSubmenu,
  onSubmenuChange,
  onRewardStars,
  soundEnabled,
}) => {
  // Story State
  const [selectedPlanet, setSelectedPlanet] = useState('Marte');
  const [selectedTopic, setSelectedTopic] = useState('Cristales de Energía');
  const [story, setStory] = useState<CosmicStory | null>(null);
  const [loadingStory, setLoadingStory] = useState(false);

  // Quiz State
  const [quizQuestion, setQuizQuestion] = useState<QuizQuestion | null>(null);
  const [loadingQuiz, setLoadingQuiz] = useState(false);
  const [quizSelectedOption, setQuizSelectedOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  // Planet Lab State
  const [labPlanet, setLabPlanet] = useState({
    name: 'Marte',
    color: 'bg-red-500',
    gravity: 0.38,
    temp: '-63 °C',
    moons: 2,
    fact: 'Marte tiene el volcán más grande de todo el Sistema Solar: ¡el Monte Olimpo!',
    jumpHeight: '3.2 metros',
  });

  const planetsList = [
    {
      name: 'Marte',
      color: 'bg-red-500',
      gravity: 0.38,
      temp: '-63 °C',
      moons: 2,
      fact: 'Marte tiene el volcán más grande de todo el Sistema Solar: ¡el Monte Olimpo!',
      jumpHeight: '3.2 metros',
    },
    {
      name: 'Júpiter',
      color: 'bg-amber-600',
      gravity: 2.52,
      temp: '-110 °C',
      moons: 95,
      fact: '¡Júpiter es tan grande que podrían caber 1,300 Tierras dentro de él!',
      jumpHeight: '0.4 metros',
    },
    {
      name: 'Saturno',
      color: 'bg-yellow-500',
      gravity: 1.06,
      temp: '-140 °C',
      moons: 146,
      fact: 'Los increíbles anillos de Saturno están hechos de agua congelada y rocas.',
      jumpHeight: '0.9 metros',
    },
    {
      name: 'Luna',
      color: 'bg-slate-400',
      gravity: 0.166,
      temp: '120 °C / -130 °C',
      moons: 0,
      fact: '¡En la Luna tus huellas de explorador durarán millones de años porque no hay viento!',
      jumpHeight: '6.0 metros',
    },
  ];

  // Fetch Story from Express backend
  const handleGenerateStory = async () => {
    if (soundEnabled) playSoundEffect('click');
    setLoadingStory(true);
    try {
      const res = await fetch('/api/robo/story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planet: selectedPlanet, topic: selectedTopic }),
      });
      const data = await res.json();
      setStory(data);
      if (soundEnabled) playSoundEffect('star');
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingStory(false);
    }
  };

  // Fetch Quiz Question from Express backend
  const handleFetchQuiz = async () => {
    if (soundEnabled) playSoundEffect('click');
    setLoadingQuiz(true);
    setQuizSelectedOption(null);
    setQuizSubmitted(false);
    try {
      const res = await fetch('/api/robo/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: 'Planetas y el Espacio' }),
      });
      const data = await res.json();
      setQuizQuestion(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingQuiz(false);
    }
  };

  const handleQuizSubmit = () => {
    if (quizSelectedOption === null || !quizQuestion || quizSubmitted) return;
    setQuizSubmitted(true);
    if (quizSelectedOption === quizQuestion.answerIndex) {
      if (soundEnabled) playSoundEffect('success');
      setQuizScore((prev) => prev + 1);
      onRewardStars(3);
    } else {
      if (soundEnabled) playSoundEffect('error');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Activity Tabs */}
      <div className="flex flex-wrap border-b-2 border-primary-container gap-2 pb-2">
        <button
          onClick={() => {
            if (soundEnabled) playSoundEffect('click');
            onSubmenuChange('stories');
          }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-sm transition-all cursor-pointer ${
            activeSubmenu === 'stories'
              ? 'bg-primary text-white shadow-md scale-105'
              : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
          }`}
          id="activity-tab-stories"
        >
          <BookOpen className="w-5 h-5" /> Cuentos Cósmicos
        </button>

        <button
          onClick={() => {
            if (soundEnabled) playSoundEffect('click');
            onSubmenuChange('quiz');
            if (!quizQuestion) handleFetchQuiz();
          }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-sm transition-all cursor-pointer ${
            activeSubmenu === 'quiz'
              ? 'bg-primary text-white shadow-md scale-105'
              : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
          }`}
          id="activity-tab-quiz"
        >
          <HelpCircle className="w-5 h-5" /> Trivia Galáctica
        </button>

        <button
          onClick={() => {
            if (soundEnabled) playSoundEffect('click');
            onSubmenuChange('planet-lab');
          }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-sm transition-all cursor-pointer ${
            activeSubmenu === 'planet-lab'
              ? 'bg-primary text-white shadow-md scale-105'
              : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
          }`}
          id="activity-tab-lab"
        >
          <Globe className="w-5 h-5" /> Lab de Planetas
        </button>
      </div>

      {/* Submenu 1: Cosmic Stories */}
      {activeSubmenu === 'stories' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white cosmic-card rounded-3xl p-6 border-4 border-primary shadow-xl space-y-4">
            <h3 className="font-display-xl text-2xl text-primary font-bold flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-secondary" /> Crea tu Aventura
            </h3>
            <p className="text-xs text-on-surface-variant font-medium">
              RoboExplorador y Gemini IA redactarán un cuento espacial único para ti.
            </p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-primary mb-1">
                  Elige el Destino:
                </label>
                <select
                  value={selectedPlanet}
                  onChange={(e) => setSelectedPlanet(e.target.value)}
                  className="w-full p-3 rounded-xl border-2 border-outline font-bold text-sm bg-surface-container"
                >
                  <option value="Marte">Marte (Planeta Rojo)</option>
                  <option value="Neptuno">Neptuno (Gigante de Hielo)</option>
                  <option value="Saturno">Saturno y sus Anillos</option>
                  <option value="Luna">La Luna y sus Cráteres</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-primary mb-1">
                  Objeto de Misión:
                </label>
                <select
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  className="w-full p-3 rounded-xl border-2 border-outline font-bold text-sm bg-surface-container"
                >
                  <option value="Cristales de Energía">Cristales de Energía Brillante</option>
                  <option value="Cofre de la Sabiduría">El Cofre de la Sabiduría</option>
                  <option value="Alien Amigable">Un Alienígena Perdido</option>
                  <option value="Telescopio Dorado">El Telescopio Dorado</option>
                </select>
              </div>

              <button
                onClick={handleGenerateStory}
                disabled={loadingStory}
                className="w-full py-3 bg-secondary-container hover:bg-secondary text-on-secondary-container font-bold rounded-full flex items-center justify-center gap-2 cursor-pointer shadow-md transition-all"
                id="btn-generate-story"
              >
                {loadingStory ? (
                  <RefreshCw className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Send className="w-5 h-5" /> ¡Escribir Cuento Cósmico!
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-surface-container-lowest rounded-3xl p-6 border-4 border-primary shadow-xl min-h-[300px] flex flex-col justify-center">
            {story ? (
              <div className="space-y-4 animate-fade-in">
                <span className="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full text-xs font-bold">
                  📖 {story.planet}
                </span>
                <h3 className="font-display-xl text-2xl font-bold text-primary">{story.title}</h3>
                <div className="prose text-sm text-on-surface leading-relaxed whitespace-pre-line font-medium bg-surface-container p-4 rounded-2xl border border-outline-variant">
                  {story.story}
                </div>
              </div>
            ) : (
              <div className="text-center text-on-surface-variant space-y-2">
                <span className="material-symbols-outlined text-6xl text-primary opacity-30">
                  auto_stories
                </span>
                <p className="font-bold text-base">Toca el botón para redactar una historia nueva.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Submenu 2: Galactic Quiz */}
      {activeSubmenu === 'quiz' && (
        <div className="max-w-2xl mx-auto bg-white cosmic-card rounded-3xl p-6 border-4 border-primary shadow-2xl space-y-5">
          <div className="flex justify-between items-center">
            <h3 className="font-display-xl text-2xl font-bold text-primary flex items-center gap-2">
              <HelpCircle className="w-6 h-6 text-secondary" /> Trivia Galáctica
            </h3>
            <span className="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full font-bold text-xs">
              Puntuación: {quizScore} ⭐
            </span>
          </div>

          {loadingQuiz ? (
            <div className="py-12 text-center text-primary font-bold flex flex-col items-center gap-2">
              <RefreshCw className="w-8 h-8 animate-spin" />
              <span>Cargando pregunta del espacio...</span>
            </div>
          ) : quizQuestion ? (
            <div className="space-y-4">
              <p className="font-headline-lg text-lg font-bold text-on-surface">
                {quizQuestion.question}
              </p>

              <div className="space-y-2">
                {quizQuestion.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      if (!quizSubmitted) setQuizSelectedOption(i);
                    }}
                    disabled={quizSubmitted}
                    className={`w-full text-left p-4 rounded-2xl border-2 font-bold text-sm transition-all flex items-center justify-between cursor-pointer ${
                      quizSelectedOption === i
                        ? 'bg-primary-container text-white border-primary shadow-md'
                        : 'bg-surface-container hover:bg-surface-container-high border-outline-variant'
                    }`}
                  >
                    <span>{opt}</span>
                    {quizSubmitted && i === quizQuestion.answerIndex && (
                      <CheckCircle2 className="w-5 h-5 text-green-400" />
                    )}
                  </button>
                ))}
              </div>

              {quizSubmitted && (
                <div className="p-4 bg-primary-fixed-dim/30 rounded-2xl border-2 border-primary text-xs font-bold text-primary space-y-1">
                  <p className="font-bold">
                    {quizSelectedOption === quizQuestion.answerIndex
                      ? '¡Excelente respuesta! Ganaste +3 Estrellas. 🎉'
                      : '¡Casi! Revisa la información relevante.'}
                  </p>
                  <p className="text-on-surface-variant font-medium">
                    💡 Dato Curioso: {quizQuestion.funFact}
                  </p>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                {!quizSubmitted ? (
                  <button
                    onClick={handleQuizSubmit}
                    disabled={quizSelectedOption === null}
                    className="w-full py-3 bg-tertiary-container hover:bg-tertiary text-white font-bold rounded-full cursor-pointer shadow-md disabled:opacity-50"
                  >
                    Responder
                  </button>
                ) : (
                  <button
                    onClick={handleFetchQuiz}
                    className="w-full py-3 bg-primary text-white font-bold rounded-full flex items-center justify-center gap-2 cursor-pointer shadow-md hover:bg-primary-container"
                  >
                    <RefreshCw className="w-4 h-4" /> Siguiente Pregunta
                  </button>
                )}
              </div>
            </div>
          ) : (
            <button
              onClick={handleFetchQuiz}
              className="w-full py-4 bg-primary text-white font-bold rounded-full cursor-pointer"
            >
              Cargar Trivia
            </button>
          )}
        </div>
      )}

      {/* Submenu 3: Planet Lab */}
      {activeSubmenu === 'planet-lab' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-3">
            <h3 className="font-label-bold font-bold text-primary text-base">
              Selecciona un astro para analizar:
            </h3>
            {planetsList.map((p) => (
              <button
                key={p.name}
                onClick={() => {
                  if (soundEnabled) playSoundEffect('click');
                  setLabPlanet(p);
                }}
                className={`w-full flex items-center gap-3 p-4 rounded-2xl border-2 font-bold text-sm transition-all cursor-pointer ${
                  labPlanet.name === p.name
                    ? 'bg-secondary-container text-on-secondary-container border-secondary shadow-md scale-[1.02]'
                    : 'bg-white hover:bg-surface-container border-outline-variant'
                }`}
              >
                <div className={`w-6 h-6 rounded-full ${p.color}`} />
                <span>{p.name}</span>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 bg-surface-container-lowest rounded-3xl p-6 border-4 border-primary shadow-xl space-y-6">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-full ${labPlanet.color} shadow-lg animate-pulse`} />
              <div>
                <h3 className="font-display-xl text-3xl font-bold text-primary">
                  {labPlanet.name}
                </h3>
                <span className="text-xs text-on-surface-variant font-bold">
                  Gravedad: {labPlanet.gravity}g
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-surface-container p-3 rounded-2xl text-center border border-outline-variant">
                <span className="block text-xs font-bold text-on-surface-variant">
                  Temperatura
                </span>
                <span className="font-bold text-sm text-primary">{labPlanet.temp}</span>
              </div>
              <div className="bg-surface-container p-3 rounded-2xl text-center border border-outline-variant">
                <span className="block text-xs font-bold text-on-surface-variant">Lunas</span>
                <span className="font-bold text-sm text-primary">{labPlanet.moons}</span>
              </div>
              <div className="bg-surface-container p-3 rounded-2xl text-center border border-outline-variant">
                <span className="block text-xs font-bold text-on-surface-variant">
                  Salto de Astronauta
                </span>
                <span className="font-bold text-sm text-secondary">{labPlanet.jumpHeight}</span>
              </div>
            </div>

            <div className="bg-primary-fixed-dim/30 p-4 rounded-2xl border-2 border-primary space-y-1">
              <h4 className="font-bold text-sm text-primary flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-secondary" /> Dato Curioso de Explorador:
              </h4>
              <p className="text-xs text-on-surface font-medium">{labPlanet.fact}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
