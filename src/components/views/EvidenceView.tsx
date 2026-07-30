import React, { useState } from 'react';
import { MissionEvidence, UserProfile, EvidenceType } from '../../types';
import { playSoundEffect } from '../../data/mockData';
import {
  Camera,
  Video,
  FileText,
  Plus,
  Star,
  Calendar,
  Sparkles,
  X,
  Upload,
  CheckCircle,
  Play,
  Award,
  MessageSquare,
  Check,
  Eye,
  Volume2,
  Mic,
  Image as ImageIcon
} from 'lucide-react';

interface EvidenceViewProps {
  user: UserProfile;
  evidences: MissionEvidence[];
  onAddEvidence: (
    notes: string,
    type?: 'photo' | 'video' | 'worksheet' | 'note',
    mediaUrl?: string,
    familyComment?: string,
    worksheetData?: any
  ) => void;
  soundEnabled: boolean;
}

export const EvidenceView: React.FC<EvidenceViewProps> = ({
  user,
  evidences,
  onAddEvidence,
  soundEnabled,
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'photo' | 'video' | 'worksheet'>('all');
  const [activeModal, setActiveModal] = useState<'photo' | 'video' | 'worksheet' | null>(null);
  
  // Selected detail lightbox/modal
  const [selectedEvidence, setSelectedEvidence] = useState<MissionEvidence | null>(null);

  // Audio simulator state
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);

  // Photo Form State
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoNote, setPhotoNote] = useState('');
  const [photoFilePreview, setPhotoFilePreview] = useState<string | null>(null);

  // Video Form State
  const [videoTitle, setVideoTitle] = useState('');
  const [videoNote, setVideoNote] = useState('');
  const [videoFilePreview, setVideoFilePreview] = useState<string | null>(null);

  // Digital Worksheet Form State
  const [worksheetStudent, setWorksheetStudent] = useState(user.name);
  const [worksheetClassroom, setWorksheetClassroom] = useState('Aula Generosos (5 años)');
  const [skills, setSkills] = useState([
    { id: '1', skill: 'Orientación Izquierda y Derecha', completed: true },
    { id: '2', skill: 'Identificación de Arriba y Abajo', completed: true },
    { id: '3', skill: 'Desplazamiento por indicaciones espaciales', completed: true },
    { id: '4', skill: 'Ubicación de objetos Delante y Detrás', completed: true },
    { id: '5', skill: 'Organización autónoma del espacio personal', completed: false },
  ]);
  const [worksheetNotes, setWorksheetNotes] = useState('');

  // Sample upload helpers
  const SAMPLE_PHOTOS = [
    'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80'
  ];

  const SAMPLE_VIDEOS = [
    'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=600&q=80'
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'photo' | 'video') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (type === 'photo') {
          setPhotoFilePreview(reader.result as string);
        } else {
          setVideoFilePreview(reader.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const submitPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (soundEnabled) playSoundEffect('success');
    const finalPhoto = photoFilePreview || SAMPLE_PHOTOS[0];
    onAddEvidence(
      photoNote || 'Fotografía enviada por la familia para verificar el avance espacial.',
      'photo',
      finalPhoto,
      photoNote || '¡Misión cumplida en familia!'
    );
    setActiveModal(null);
    setPhotoTitle('');
    setPhotoNote('');
    setPhotoFilePreview(null);
  };

  const submitVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (soundEnabled) playSoundEffect('success');
    const finalVideo = videoFilePreview || SAMPLE_VIDEOS[0];
    onAddEvidence(
      videoNote || 'Video corto mostrando el recorrido de orientación espacial del cadete.',
      'video',
      finalVideo,
      videoNote || '¡Demostración en video lograda con éxito!'
    );
    setActiveModal(null);
    setVideoTitle('');
    setVideoNote('');
    setVideoFilePreview(null);
  };

  const submitWorksheet = (e: React.FormEvent) => {
    e.preventDefault();
    if (soundEnabled) playSoundEffect('success');
    const completedCount = skills.filter(s => s.completed).length;
    const score = `${completedCount * 2} / 10`;

    onAddEvidence(
      `Ficha pedagógica evaluada: ${completedCount} de ${skills.length} nociones logradas.`,
      'worksheet',
      undefined,
      worksheetNotes || 'Ficha digital respondida y validada por la familia.',
      {
        studentName: worksheetStudent,
        classroom: worksheetClassroom,
        score,
        evaluatedSkills: skills,
        teacherNotes: worksheetNotes || '¡Excelente trabajo en la ficha interactiva!'
      }
    );
    setActiveModal(null);
  };

  const toggleSkill = (id: string) => {
    if (soundEnabled) playSoundEffect('click');
    setSkills(prev =>
      prev.map(s => (s.id === id ? { ...s, completed: !s.completed } : s))
    );
  };

  const filteredEvidences = evidences.filter(e => {
    if (activeFilter === 'all') return true;
    return e.type === activeFilter;
  });

  const handlePlayAudio = (id: string) => {
    if (soundEnabled) playSoundEffect('star');
    setPlayingAudioId(id);
    setTimeout(() => setPlayingAudioId(null), 2500);
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto font-['Quicksand',sans-serif] pb-12">
      {/* Header Banner */}
      <div className="bg-white border-4 border-[#0038a4] rounded-[28px] p-6 shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-[#2a52be]/10 text-[#0038a4] px-4 py-1.5 rounded-full font-black text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4" /> Portafolio Pedagógico Familiar
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0038a4] flex items-center justify-center md:justify-start gap-2">
            <span>📷</span> Registro de Evidencias
          </h2>
          <p className="text-base md:text-lg font-bold text-[#434653]">
            Sube fotos, videos cortos o completa la ficha digital para verificar los logros espaciales del alumno.
          </p>
        </div>

        {/* Total Evidence Badge */}
        <div className="bg-[#fcd400] border-4 border-[#705d00] rounded-2xl px-6 py-4 text-center shrink-0 shadow-md">
          <p className="text-xs font-black uppercase text-[#6e5c00]">Total Subidas</p>
          <p className="text-3xl font-black text-[#1a1b22]">{evidences.length} Evidencias</p>
        </div>
      </div>

      {/* 3 Main Action Buttons to Add Evidence */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Button 1: Subir Fotografía */}
        <button
          onClick={() => {
            if (soundEnabled) playSoundEffect('click');
            setActiveModal('photo');
          }}
          className="bg-white border-4 border-[#0038a4] rounded-[24px] p-6 text-center hover:-translate-y-1 hover:shadow-2xl transition-all cursor-pointer group flex flex-col items-center gap-3 relative overflow-hidden"
          id="btn-upload-photo"
        >
          <div className="w-20 h-20 rounded-full bg-[#2a52be] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <Camera className="w-10 h-10" />
          </div>
          <div>
            <h3 className="font-extrabold text-xl text-[#0038a4] flex items-center justify-center gap-1">
              📷 Subir Fotografía
            </h3>
            <p className="text-xs font-semibold text-[#434653] mt-1">
              Foto de la actividad o circuito en casa
            </p>
          </div>
          <span className="cosmic-btn-tertiary px-5 py-2 text-xs font-black rounded-full uppercase mt-2">
            + Añadir Foto
          </span>
        </button>

        {/* Button 2: Subir Video Corto */}
        <button
          onClick={() => {
            if (soundEnabled) playSoundEffect('click');
            setActiveModal('video');
          }}
          className="bg-white border-4 border-[#705d00] rounded-[24px] p-6 text-center hover:-translate-y-1 hover:shadow-2xl transition-all cursor-pointer group flex flex-col items-center gap-3 relative overflow-hidden"
          id="btn-upload-video"
        >
          <div className="w-20 h-20 rounded-full bg-[#fcd400] text-[#6e5c00] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <Video className="w-10 h-10" />
          </div>
          <div>
            <h3 className="font-extrabold text-xl text-[#705d00] flex items-center justify-center gap-1">
              🎥 Video Corto
            </h3>
            <p className="text-xs font-semibold text-[#434653] mt-1">
              Grabación breve de desplazamientos (30s)
            </p>
          </div>
          <span className="cosmic-btn-secondary px-5 py-2 text-xs font-black rounded-full uppercase mt-2">
            + Añadir Video
          </span>
        </button>

        {/* Button 3: Ficha Digital Completada */}
        <button
          onClick={() => {
            if (soundEnabled) playSoundEffect('click');
            setActiveModal('worksheet');
          }}
          className="bg-white border-4 border-[#00691b] rounded-[24px] p-6 text-center hover:-translate-y-1 hover:shadow-2xl transition-all cursor-pointer group flex flex-col items-center gap-3 relative overflow-hidden"
          id="btn-upload-worksheet"
        >
          <div className="w-20 h-20 rounded-full bg-[#00691b] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <FileText className="w-10 h-10" />
          </div>
          <div>
            <h3 className="font-extrabold text-xl text-[#00691b] flex items-center justify-center gap-1">
              📄 Ficha Digital
            </h3>
            <p className="text-xs font-semibold text-[#434653] mt-1">
              Completar lista de verificación de habilidades
            </p>
          </div>
          <span className="cosmic-btn-tertiary px-5 py-2 text-xs font-black rounded-full uppercase mt-2">
            + Llenar Ficha
          </span>
        </button>
      </div>

      {/* Filter Category Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#c4c5d5] pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-5 py-2.5 rounded-full font-bold text-sm transition-all cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-[#0038a4] text-white shadow-md'
                : 'bg-[#eeedf7] text-[#434653] hover:bg-[#e2e1eb]'
            }`}
          >
            Todas ({evidences.length})
          </button>
          <button
            onClick={() => setActiveFilter('photo')}
            className={`px-5 py-2.5 rounded-full font-bold text-sm transition-all cursor-pointer flex items-center gap-1.5 ${
              activeFilter === 'photo'
                ? 'bg-[#0038a4] text-white shadow-md'
                : 'bg-[#eeedf7] text-[#434653] hover:bg-[#e2e1eb]'
            }`}
          >
            <Camera className="w-4 h-4" /> 📷 Fotos
          </button>
          <button
            onClick={() => setActiveFilter('video')}
            className={`px-5 py-2.5 rounded-full font-bold text-sm transition-all cursor-pointer flex items-center gap-1.5 ${
              activeFilter === 'video'
                ? 'bg-[#705d00] text-white shadow-md'
                : 'bg-[#eeedf7] text-[#434653] hover:bg-[#e2e1eb]'
            }`}
          >
            <Video className="w-4 h-4" /> 🎥 Videos
          </button>
          <button
            onClick={() => setActiveFilter('worksheet')}
            className={`px-5 py-2.5 rounded-full font-bold text-sm transition-all cursor-pointer flex items-center gap-1.5 ${
              activeFilter === 'worksheet'
                ? 'bg-[#00691b] text-white shadow-md'
                : 'bg-[#eeedf7] text-[#434653] hover:bg-[#e2e1eb]'
            }`}
          >
            <FileText className="w-4 h-4" /> 📄 Fichas Digitales
          </button>
        </div>

        <p className="text-xs font-bold text-[#434653]">
          Mostrando {filteredEvidences.length} evidencias
        </p>
      </div>

      {/* Evidences Grid / Cards Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredEvidences.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-[24px] border-4 border-[#0038a4] p-5 shadow-lg flex flex-col justify-between space-y-4 hover:shadow-2xl transition-all relative overflow-hidden"
          >
            {/* Header of Evidence Card */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-md ${
                    item.type === 'photo'
                      ? 'bg-[#2a52be]'
                      : item.type === 'video'
                      ? 'bg-[#705d00]'
                      : item.type === 'worksheet'
                      ? 'bg-[#00691b]'
                      : 'bg-[#0038a4]'
                  }`}
                >
                  <span className="material-symbols-outlined text-2xl">{item.badgeIcon}</span>
                </div>
                <div>
                  <span className="text-[11px] font-black uppercase text-[#434653] tracking-wide">
                    {item.type === 'photo'
                      ? 'Fotografía'
                      : item.type === 'video'
                      ? 'Video Corto'
                      : item.type === 'worksheet'
                      ? 'Ficha Digital'
                      : 'Nota'}
                  </span>
                  <h3 className="font-extrabold text-lg text-[#0038a4] leading-snug">
                    {item.missionTitle}
                  </h3>
                </div>
              </div>

              {/* Star Badge */}
              <div className="flex items-center gap-1 bg-[#fcd400] text-[#6e5c00] px-3 py-1 rounded-full font-black text-xs shadow-xs shrink-0">
                <Star className="w-4 h-4 fill-[#6e5c00]" /> +{item.starsEarned}
              </div>
            </div>

            {/* Content Preview Depending on Evidence Type */}
            {item.type === 'photo' && item.mediaUrl && (
              <div
                onClick={() => setSelectedEvidence(item)}
                className="relative aspect-video rounded-2xl overflow-hidden border-2 border-[#c4c5d5] cursor-pointer group shadow-inner"
              >
                <img
                  src={item.mediaUrl}
                  alt={item.missionTitle}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-sm gap-2">
                  <Eye className="w-5 h-5" /> Ver en Pantalla Completa
                </div>
              </div>
            )}

            {item.type === 'video' && item.mediaUrl && (
              <div
                onClick={() => setSelectedEvidence(item)}
                className="relative aspect-video rounded-2xl overflow-hidden border-2 border-[#705d00] cursor-pointer group bg-slate-900 shadow-inner flex items-center justify-center"
              >
                <img
                  src={item.mediaUrl}
                  alt={item.missionTitle}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform"
                />
                <div className="absolute w-16 h-16 rounded-full bg-[#fcd400] text-[#6e5c00] flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 fill-[#6e5c00] ml-1" />
                </div>
                <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                  0:30 Video
                </span>
              </div>
            )}

            {item.type === 'worksheet' && item.worksheetData && (
              <div
                onClick={() => setSelectedEvidence(item)}
                className="bg-[#faf8ff] border-2 border-[#00691b] rounded-2xl p-4 cursor-pointer hover:bg-[#eeedf7] transition-colors space-y-2"
              >
                <div className="flex justify-between items-center border-b border-[#c4c5d5] pb-2">
                  <div className="flex items-center gap-2 font-black text-sm text-[#00691b]">
                    <Award className="w-5 h-5" /> Calificación: {item.worksheetData.score}
                  </div>
                  <span className="bg-[#83e881] text-[#002204] font-black text-[10px] px-2.5 py-0.5 rounded-full uppercase">
                    Completado
                  </span>
                </div>
                <p className="text-xs font-bold text-[#1a1b22]">
                  Estudiante: {item.worksheetData.studentName}
                </p>
                <div className="space-y-1 pt-1">
                  {item.worksheetData.evaluatedSkills.slice(0, 3).map((sk, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-[#434653]">
                      <CheckCircle className={`w-4 h-4 ${sk.completed ? 'text-[#00691b]' : 'text-slate-300'}`} />
                      <span>{sk.skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Notes & Family Comments */}
            <div className="space-y-2 bg-[#eeedf7] p-3 rounded-2xl">
              <p className="text-xs font-semibold text-[#1a1b22]">
                💬 <span className="font-extrabold">Observación:</span> {item.notes}
              </p>
              {item.familyComment && (
                <p className="text-xs italic text-[#0038a4] border-l-2 border-[#0038a4] pl-2 font-semibold">
                  " {item.familyComment} "
                </p>
              )}
            </div>

            {/* Footer metadata & voice note player */}
            <div className="pt-2 border-t border-[#c4c5d5] flex items-center justify-between text-xs font-bold text-[#434653]">
              <div className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#0038a4]" /> {item.date}
              </div>

              <button
                onClick={() => handlePlayAudio(item.id)}
                className="px-3 py-1.5 bg-white border border-[#0038a4] rounded-full text-[#0038a4] font-bold text-xs flex items-center gap-1.5 hover:bg-[#dce1ff] transition-all cursor-pointer"
              >
                {playingAudioId === item.id ? (
                  <>
                    <Volume2 className="w-4 h-4 text-secondary animate-pulse" /> Escuchando...
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4" /> Escuchar Voz
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL 1: SUBIR FOTOGRAFÍA */}
      {activeModal === 'photo' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-[32px] border-4 border-[#0038a4] p-6 md:p-8 max-w-lg w-full shadow-2xl space-y-5 relative">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-[#434653] hover:text-[#1a1b22] p-2 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center space-y-1">
              <div className="w-16 h-16 rounded-full bg-[#2a52be] text-white mx-auto flex items-center justify-center shadow-md">
                <Camera className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0038a4]">📷 Subir Fotografía</h3>
              <p className="text-xs font-bold text-[#434653]">
                Adjunta una foto del Cadete realizando los ejercicios espaciales.
              </p>
            </div>

            <form onSubmit={submitPhoto} className="space-y-4">
              {/* Image Dropzone / Preview */}
              <div className="border-4 border-dashed border-[#2a52be] rounded-2xl p-4 text-center bg-[#faf8ff] space-y-3">
                {photoFilePreview ? (
                  <div className="relative aspect-video rounded-xl overflow-hidden border-2 border-[#0038a4]">
                    <img src={photoFilePreview} alt="Preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setPhotoFilePreview(null)}
                      className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label className="cursor-pointer flex flex-col items-center gap-2 py-4">
                    <Upload className="w-10 h-10 text-[#0038a4] animate-bounce" />
                    <span className="font-extrabold text-sm text-[#0038a4]">
                      Haz clic para seleccionar o arrastra una foto
                    </span>
                    <span className="text-[11px] font-semibold text-[#434653]">
                      Formatos aceptados: JPG, PNG, WEBP (Máx 10MB)
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, 'photo')}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {/* Title & Comment */}
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-black uppercase text-[#0038a4] mb-1">
                    Título o Actividad
                  </label>
                  <input
                    type="text"
                    value={photoTitle}
                    onChange={(e) => setPhotoTitle(e.target.value)}
                    placeholder="Ej. Armado de circuito en la sala"
                    className="w-full p-3 rounded-2xl border-2 border-[#c4c5d5] font-bold text-sm bg-[#faf8ff]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-[#0038a4] mb-1">
                    Comentario Familiar
                  </label>
                  <textarea
                    rows={2}
                    value={photoNote}
                    onChange={(e) => setPhotoNote(e.target.value)}
                    placeholder="Escribe una observación de la actividad..."
                    className="w-full p-3 rounded-2xl border-2 border-[#c4c5d5] font-bold text-sm bg-[#faf8ff]"
                  />
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="w-1/2 py-3 bg-[#eeedf7] text-[#434653] font-bold rounded-full cursor-pointer hover:bg-[#e2e1eb]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-1/2 cosmic-btn-tertiary py-3 font-extrabold text-sm rounded-full uppercase cursor-pointer"
                >
                  🚀 Guardar Foto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: SUBIR VIDEO CORTO */}
      {activeModal === 'video' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-[32px] border-4 border-[#705d00] p-6 md:p-8 max-w-lg w-full shadow-2xl space-y-5 relative">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-[#434653] hover:text-[#1a1b22] p-2 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center space-y-1">
              <div className="w-16 h-16 rounded-full bg-[#fcd400] text-[#6e5c00] mx-auto flex items-center justify-center shadow-md">
                <Video className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#705d00]">🎥 Subir Video Corto</h3>
              <p className="text-xs font-bold text-[#434653]">
                Graba o sube un video breve (hasta 1 minuto) mostrando el recorrido espacial.
              </p>
            </div>

            <form onSubmit={submitVideo} className="space-y-4">
              <div className="border-4 border-dashed border-[#705d00] rounded-2xl p-4 text-center bg-[#faf8ff] space-y-3">
                {videoFilePreview ? (
                  <div className="relative aspect-video rounded-xl overflow-hidden border-2 border-[#705d00]">
                    <img src={videoFilePreview} alt="Preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setVideoFilePreview(null)}
                      className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label className="cursor-pointer flex flex-col items-center gap-2 py-4">
                    <Upload className="w-10 h-10 text-[#705d00] animate-bounce" />
                    <span className="font-extrabold text-sm text-[#705d00]">
                      Seleccionar archivo de video MP4/MOV
                    </span>
                    <span className="text-[11px] font-semibold text-[#434653]">
                      Carga directa de clip espacial
                    </span>
                    <input
                      type="file"
                      accept="video/*"
                      onChange={(e) => handleFileUpload(e, 'video')}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-[#705d00] mb-1">
                  Descripción del Video
                </label>
                <textarea
                  rows={2}
                  value={videoNote}
                  onChange={(e) => setVideoNote(e.target.value)}
                  placeholder="Ej. Leo explicando 'Avanzo adelante y giro a la derecha'..."
                  className="w-full p-3 rounded-2xl border-2 border-[#c4c5d5] font-bold text-sm bg-[#faf8ff]"
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="w-1/2 py-3 bg-[#eeedf7] text-[#434653] font-bold rounded-full cursor-pointer hover:bg-[#e2e1eb]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-1/2 cosmic-btn-secondary py-3 font-extrabold text-sm rounded-full uppercase cursor-pointer"
                >
                  🚀 Guardar Video
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: FICHA DIGITAL COMPLETADA */}
      {activeModal === 'worksheet' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fade-in overflow-y-auto">
          <div className="bg-white rounded-[32px] border-4 border-[#00691b] p-6 md:p-8 max-w-xl w-full shadow-2xl space-y-5 relative my-8">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-[#434653] hover:text-[#1a1b22] p-2 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center space-y-1">
              <div className="w-16 h-16 rounded-full bg-[#00691b] text-white mx-auto flex items-center justify-center shadow-md">
                <FileText className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#00691b]">📄 Ficha Digital de Evaluación</h3>
              <p className="text-xs font-bold text-[#434653]">
                Verifica junto al niño(a) cada una de las habilidades espaciales trabajadas.
              </p>
            </div>

            <form onSubmit={submitWorksheet} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black uppercase text-[#00691b] mb-1">
                    Nombre del Estudiante
                  </label>
                  <input
                    type="text"
                    value={worksheetStudent}
                    onChange={(e) => setWorksheetStudent(e.target.value)}
                    className="w-full p-3 rounded-2xl border-2 border-[#c4c5d5] font-bold text-sm bg-[#faf8ff]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase text-[#00691b] mb-1">
                    Aula / Grado
                  </label>
                  <input
                    type="text"
                    value={worksheetClassroom}
                    onChange={(e) => setWorksheetClassroom(e.target.value)}
                    className="w-full p-3 rounded-2xl border-2 border-[#c4c5d5] font-bold text-sm bg-[#faf8ff]"
                    required
                  />
                </div>
              </div>

              {/* Skills Checklist */}
              <div className="space-y-2 bg-[#faf8ff] border-2 border-[#83e881] p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-[#00691b] mb-2">
                  Checklist de Nociones Espaciales (Marcar si se cumplió):
                </p>
                {skills.map((sk) => (
                  <label
                    key={sk.id}
                    onClick={() => toggleSkill(sk.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-all ${
                      sk.completed
                        ? 'bg-white border-[#00691b] text-[#00691b] font-bold'
                        : 'bg-white/60 border-slate-200 text-[#434653]'
                    }`}
                  >
                    <span className="text-xs font-bold">{sk.skill}</span>
                    <div
                      className={`w-6 h-6 rounded-md flex items-center justify-center border-2 ${
                        sk.completed
                          ? 'bg-[#00691b] border-[#00691b] text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {sk.completed && <Check className="w-4 h-4 stroke-[3]" />}
                    </div>
                  </label>
                ))}
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-[#00691b] mb-1">
                  Notas de la Familia / Docente
                </label>
                <textarea
                  rows={2}
                  value={worksheetNotes}
                  onChange={(e) => setWorksheetNotes(e.target.value)}
                  placeholder="Añade observaciones adicionales del desempeño espacial..."
                  className="w-full p-3 rounded-2xl border-2 border-[#c4c5d5] font-bold text-sm bg-[#faf8ff]"
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="w-1/2 py-3 bg-[#eeedf7] text-[#434653] font-bold rounded-full cursor-pointer hover:bg-[#e2e1eb]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-1/2 cosmic-btn-tertiary py-3 font-extrabold text-sm rounded-full uppercase cursor-pointer"
                >
                  🚀 Enviar Ficha Digital
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* LIGHTBOX DETAIL MODAL */}
      {selectedEvidence && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-[32px] border-4 border-[#0038a4] p-6 max-w-2xl w-full shadow-2xl space-y-4 relative overflow-hidden">
            <button
              onClick={() => setSelectedEvidence(null)}
              className="absolute top-4 right-4 bg-slate-100 p-2 rounded-full text-[#1a1b22] hover:bg-slate-200 cursor-pointer z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-3xl text-[#0038a4]">
                {selectedEvidence.badgeIcon}
              </span>
              <div>
                <h3 className="font-extrabold text-2xl text-[#0038a4]">
                  {selectedEvidence.missionTitle}
                </h3>
                <p className="text-xs font-bold text-[#434653]">{selectedEvidence.date}</p>
              </div>
            </div>

            {selectedEvidence.type === 'photo' && selectedEvidence.mediaUrl && (
              <div className="rounded-2xl overflow-hidden border-2 border-[#0038a4]">
                <img
                  src={selectedEvidence.mediaUrl}
                  alt={selectedEvidence.missionTitle}
                  className="w-full h-auto max-h-[60vh] object-contain bg-slate-950"
                />
              </div>
            )}

            {selectedEvidence.type === 'video' && selectedEvidence.mediaUrl && (
              <div className="rounded-2xl overflow-hidden border-2 border-[#705d00] aspect-video bg-black flex items-center justify-center relative">
                <img
                  src={selectedEvidence.mediaUrl}
                  alt={selectedEvidence.missionTitle}
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white space-y-2">
                  <div className="w-16 h-16 rounded-full bg-[#fcd400] text-[#6e5c00] flex items-center justify-center shadow-2xl">
                    <Play className="w-8 h-8 fill-[#6e5c00] ml-1" />
                  </div>
                  <p className="font-bold text-sm bg-black/60 px-3 py-1 rounded-full">
                    Reproduciendo Video Corto (0:30)
                  </p>
                </div>
              </div>
            )}

            {selectedEvidence.type === 'worksheet' && selectedEvidence.worksheetData && (
              <div className="bg-[#faf8ff] border-4 border-[#00691b] rounded-2xl p-5 space-y-3">
                <div className="flex justify-between items-center border-b-2 border-[#83e881] pb-2">
                  <div>
                    <h4 className="font-extrabold text-lg text-[#00691b]">Ficha Digital Oficial</h4>
                    <p className="text-xs font-bold text-[#434653]">
                      Estudiante: {selectedEvidence.worksheetData.studentName}
                    </p>
                  </div>
                  <div className="bg-[#00691b] text-white px-4 py-2 rounded-2xl font-black text-lg">
                    {selectedEvidence.worksheetData.score}
                  </div>
                </div>

                <div className="space-y-1 pt-1">
                  <p className="text-xs font-black uppercase text-[#00691b]">Habilidades Verificadas:</p>
                  {selectedEvidence.worksheetData.evaluatedSkills.map((sk, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-bold text-[#1a1b22]">
                      <CheckCircle className={`w-4 h-4 ${sk.completed ? 'text-[#00691b]' : 'text-slate-300'}`} />
                      <span>{sk.skill}</span>
                    </div>
                  ))}
                </div>

                {selectedEvidence.worksheetData.teacherNotes && (
                  <p className="text-xs font-semibold text-[#0038a4] bg-white p-3 rounded-xl border border-[#c4c5d5]">
                    📝 <span className="font-bold">Nota Pedagógica:</span>{' '}
                    {selectedEvidence.worksheetData.teacherNotes}
                  </p>
                )}
              </div>
            )}

            <div className="bg-[#eeedf7] p-4 rounded-2xl space-y-1">
              <p className="text-xs font-bold text-[#1a1b22]">
                <span className="font-black text-[#0038a4]">Observaciones:</span>{' '}
                {selectedEvidence.notes}
              </p>
              {selectedEvidence.familyComment && (
                <p className="text-xs italic text-[#705d00] font-bold">
                  Comentario de la familia: "{selectedEvidence.familyComment}"
                </p>
              )}
            </div>

            <button
              onClick={() => setSelectedEvidence(null)}
              className="w-full cosmic-btn-tertiary py-3 font-extrabold rounded-full uppercase cursor-pointer"
            >
              Cerrar Vista
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
