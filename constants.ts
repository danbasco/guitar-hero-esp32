import { NoteColor, Song } from './types';

// Visual Colors for Frets
export const FRET_COLORS = {
  [NoteColor.GREEN]: 'bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.8)] border-green-300',
  [NoteColor.RED]: 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.8)] border-red-300',
  [NoteColor.YELLOW]: 'bg-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.8)] border-yellow-200',
  [NoteColor.BLUE]: 'bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)] border-blue-300',
  [NoteColor.ORANGE]: 'bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.8)] border-orange-300',
};

export const HIT_WINDOW = {
  PERFECT: 0.15, // +/- 150ms (Mais fácil)
  GOOD: 0.35,    // +/- 350ms
  BAD: 0.5,      // +/- 500ms
};

export const SCROLL_SPEED = 350; // Pixels per second (Mais lento, era 600)
export const HIT_POSITION_Y = 500; // Where the hit line is on the track (px from top)

// Mock Song: "Axé do Futuro"
const generateMockMap = (bpm: number, duration: number): any[] => {
  const notes = [];
  const beatTime = 60 / bpm;
  let currentTime = 2.0; // Start delay
  
  while (currentTime < duration) {
    const pattern = Math.random();
    
    // Padrões simplificados e mais espaçados
    if (pattern < 0.7) {
      // Single note (Maioria das notas)
      notes.push({ time: currentTime, fret: Math.floor(Math.random() * 5) });
    } else if (pattern < 0.85) {
      // Chord (Raro) - sequencial simples
      notes.push({ time: currentTime, fret: Math.floor(Math.random() * 3) });
      notes.push({ time: currentTime + 0.2, fret: Math.floor(Math.random() * 2) + 3 });
    } else if (pattern < 0.95) {
      // Staircase lenta
      notes.push({ time: currentTime, fret: 0 });
      notes.push({ time: currentTime + 0.3, fret: 1 });
      notes.push({ time: currentTime + 0.6, fret: 2 });
    }
    // 5% de chance de pausa extra

    // Aumenta o intervalo entre notas (1.5x a 2x o tempo da batida original para menos densidade)
    currentTime += beatTime * (1.5 + Math.random());
  }
  return notes.map((n, i) => ({ ...n, id: `note-${i}` }));
};

export const SONGS: Song[] = [
  {
    id: '1',
    title: 'Festa no Pelô',
    artist: 'Banda Virtual',
    difficulty: 'Fácil',
    bpm: 100,
    duration: 60,
    // URL de teste pública
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', 
    map: generateMockMap(100, 60),
  },
  {
    id: '2',
    title: 'Trovão de Itapuã',
    artist: 'Cyber Olodum',
    difficulty: 'Médio',
    bpm: 140,
    duration: 90,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    map: generateMockMap(140, 90),
  },
  {
    id: '3',
    title: 'Speed Frevo',
    artist: 'Metal Elétrico',
    difficulty: 'Difícil',
    bpm: 180,
    duration: 120,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    map: generateMockMap(180, 120),
  }
];