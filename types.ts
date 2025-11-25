export enum GameState {
  MENU,
  SONG_SELECT,
  PLAYING,
  RESULTS,
  TUTORIAL
}

export enum NoteColor {
  GREEN = 0,
  RED = 1,
  YELLOW = 2,
  BLUE = 3,
  ORANGE = 4
}

export interface NoteData {
  time: number; // Time in seconds
  fret: NoteColor;
  id: string;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  bpm: number;
  duration: number;
  audioUrl?: string; // Optional for mock
  map: NoteData[];
}

export interface ScoreEntry {
  name: string;
  score: number;
  percent: number;
  maxCombo: number;
  songTitle: string;
}

export interface GameSessionStats {
  score: number;
  combo: number;
  maxCombo: number;
  hits: {
    perfect: number;
    good: number;
    bad: number;
    miss: number;
  };
  health: number; // 0 to 100
}

export interface WSCommand {
  fret?: number; // 0-4
  pressed?: boolean;
  action?: 'strum';
  direction?: 'down' | 'up';
  timestamp?: number;
}
