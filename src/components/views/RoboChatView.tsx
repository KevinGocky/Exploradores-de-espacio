import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { playSoundEffect, ROBO_IMAGE } from '../../data/mockData';
import { MessageSquare, Send, Sparkles, Volume2, Bot, User } from 'lucide-react';

interface RoboChatViewProps {
  user: UserProfile;
  soundEnabled: boolean;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'robo';
  text: string;
  timestamp: string;
}

export const RoboChatView: React.FC<RoboChatViewProps> = ({ user, soundEnabled }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'robo',
      text: `¡Hola Cadete ${user.name}! 🚀 Soy RoboExplorador. ¿En qué te puedo ayudar hoy? ¡Pregúntame sobre cualquier planeta, estrella o pista para tus misiones! 🤖⭐`,
      timestamp: 'Ahora',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);

  const quickPrompts = [
    '¿De qué están hechos los anillos de Saturno?',
    'Dame una pista para la Misión de Ruta 🚀',
    '¿Cuál es el planeta más caliente?',
    '¿Por qué las estrellas brillan?',
  ];

  const sendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;
    if (soundEnabled) playSoundEffect('click');

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: 'Ahora',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setLoading(true);

    try {
      const res = await fetch('/api/robo/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          missionContext: `Cadete ${user.name} en nivel ${user.level}`,
        }),
      });

      const data = await res.json();
      const roboMsg: ChatMessage = {
        id: `r-${Date.now()}`,
        sender: 'robo',
        text: data.reply || '¡Bip bop! ¡Vamos a explorar juntos!',
        timestamp: 'Ahora',
      };

      setMessages((prev) => [...prev, roboMsg]);
      if (soundEnabled) playSoundEffect('star');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSpeakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.pitch = 1.2;
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in flex flex-col h-[calc(100vh-140px)]">
      {/* Header */}
      <div className="bg-primary-container text-white p-5 rounded-3xl border-4 border-white/50 shadow-xl flex items-center gap-4 shrink-0">
        <img
          src={ROBO_IMAGE}
          alt="RoboExplorador"
          className="w-16 h-16 object-contain drop-shadow-lg bg-white rounded-2xl p-1"
        />
        <div>
          <h2 className="font-display-xl text-2xl md:text-3xl font-bold flex items-center gap-2">
            RoboChat IA Asistente
          </h2>
          <p className="text-xs text-secondary-fixed font-bold">
            Tu compañero de vuelo inteligente listo para responder 24/7.
          </p>
        </div>
      </div>

      {/* Quick Prompts Bar */}
      <div className="flex gap-2 overflow-x-auto pb-1 shrink-0">
        {quickPrompts.map((qp, idx) => (
          <button
            key={idx}
            onClick={() => sendMessage(qp)}
            className="px-3.5 py-2 bg-surface-container hover:bg-surface-container-high rounded-full font-bold text-xs text-primary whitespace-nowrap border border-outline-variant cursor-pointer transition-colors shrink-0"
          >
            💡 {qp}
          </button>
        ))}
      </div>

      {/* Messages Scroll Box */}
      <div className="flex-1 bg-surface-container-lowest rounded-3xl border-4 border-primary p-4 md:p-6 shadow-inner overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border-2 ${
                msg.sender === 'user'
                  ? 'bg-secondary-container text-on-secondary-container border-secondary'
                  : 'bg-primary-container text-white border-primary'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
            </div>

            <div
              className={`max-w-[80%] p-4 rounded-3xl font-medium text-sm border-2 shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-secondary-container text-on-secondary-container border-secondary rounded-tr-none'
                  : 'bg-white text-on-surface border-primary-container rounded-tl-none'
              }`}
            >
              <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              {msg.sender === 'robo' && (
                <button
                  onClick={() => handleSpeakText(msg.text)}
                  className="mt-2 text-[11px] font-bold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Escuchar Voz
                </button>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-primary font-bold text-xs bg-white p-3 rounded-2xl w-fit border border-primary animate-pulse">
            <Bot className="w-4 h-4" /> RoboExplorador está pensando...
          </div>
        )}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(inputText);
        }}
        className="flex gap-3 shrink-0"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Escribe tu pregunta para RoboExplorador..."
          className="flex-1 p-4 rounded-full border-4 border-primary font-bold text-sm bg-white shadow-lg focus:outline-none focus:ring-2 focus:ring-secondary"
        />
        <button
          type="submit"
          disabled={!inputText.trim() || loading}
          className="px-6 rounded-full bg-secondary-container hover:bg-secondary text-on-secondary-container font-bold shadow-lg flex items-center justify-center cursor-pointer disabled:opacity-50"
        >
          <Send className="w-6 h-6" />
        </button>
      </form>
    </div>
  );
};
