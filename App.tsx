import React, { useState, useEffect } from 'react';
import { GameState, Song, ScoreEntry, GameSessionStats } from './types';
import { SONGS } from './constants';
import GameScreen from './components/GameScreen';

function App() {
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [lastStats, setLastStats] = useState<GameSessionStats | null>(null);
  const [leaderboard, setLeaderboard] = useState<ScoreEntry[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('axeHeroLeaderboard');
    if (saved) {
      setLeaderboard(JSON.parse(saved));
    }
  }, []);

  const saveScore = (stats: GameSessionStats, song: Song) => {
    const newEntry: ScoreEntry = {
      name: "Jogador Axé", // Simple default, could be an input in a full version
      score: stats.score,
      percent: Math.floor(((stats.hits.perfect + stats.hits.good + stats.hits.bad) / (song.map.length || 1)) * 100), // Approximate % calculation
      maxCombo: stats.maxCombo,
      songTitle: song.title
    };

    const newBoard = [...leaderboard, newEntry]
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);
    
    setLeaderboard(newBoard);
    localStorage.setItem('axeHeroLeaderboard', JSON.stringify(newBoard));
    setLastStats(stats);
    setGameState(GameState.RESULTS);
  };

  // --- RENDERS ---

  const renderMenu = () => (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-axe-purple via-axe-red to-axe-orange text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      
      {/* Decorative Ribbons */}
      <div className="absolute top-0 left-10 w-4 h-64 bg-axe-blue animate-float"></div>
      <div className="absolute top-0 right-20 w-4 h-48 bg-axe-green animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-0 left-1/3 w-4 h-80 bg-axe-yellow animate-float" style={{ animationDelay: '0.5s' }}></div>

      <h1 className="text-8xl font-display mb-2 drop-shadow-[0_5px_5px_rgba(0,0,0,0.5)] tracking-wider">AXÉ HERO</h1>
      <p className="text-2xl font-axe mb-12 text-axe-yellow drop-shadow-md">O Ritmo da Bahia</p>

      <div className="flex flex-col gap-6 w-64 z-10">
        <button 
          onClick={() => setGameState(GameState.SONG_SELECT)}
          className="bg-white text-axe-purple font-black text-2xl py-4 rounded-xl shadow-[0_5px_0_rgb(200,200,200)] hover:translate-y-1 hover:shadow-none transition-all active:bg-gray-200"
        >
          JOGAR
        </button>
        <button className="bg-transparent border-4 border-white text-white font-bold text-xl py-3 rounded-xl hover:bg-white/10 transition-colors">
          CRÉDITOS
        </button>
      </div>

      <div className="mt-16 text-center z-10">
        <h3 className="text-xl font-bold mb-4">Top Jogadores</h3>
        <div className="bg-black/40 p-6 rounded-xl backdrop-blur-sm w-96 max-h-48 overflow-y-auto">
           {leaderboard.length === 0 ? (
             <p className="text-gray-300">Nenhum recorde ainda!</p>
           ) : (
             leaderboard.slice(0, 3).map((entry, i) => (
               <div key={i} className="flex justify-between border-b border-white/20 py-2 last:border-0">
                 <span className="text-axe-yellow font-bold">#{i+1} {entry.name}</span>
                 <span>{entry.score.toLocaleString()}</span>
               </div>
             ))
           )}
        </div>
      </div>
    </div>
  );

  const renderSongSelect = () => (
    <div className="min-h-screen bg-gray-900 text-white p-10 flex flex-col">
      <button onClick={() => setGameState(GameState.MENU)} className="self-start text-gray-400 hover:text-white mb-6 font-bold">
        &larr; VOLTAR
      </button>
      
      <h2 className="text-5xl font-display text-axe-yellow mb-8 text-center">SELECIONE A MÚSICA</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto w-full">
        {SONGS.map((song) => (
          <div 
            key={song.id}
            onClick={() => { setSelectedSong(song); setGameState(GameState.PLAYING); }}
            className="group relative bg-gray-800 rounded-2xl p-6 border-2 border-transparent hover:border-axe-blue cursor-pointer transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(0,191,255,0.4)]"
          >
            <div className="absolute -top-4 -right-4 bg-axe-purple text-white w-12 h-12 flex items-center justify-center rounded-full font-bold shadow-lg group-hover:animate-bounce">
              {song.bpm}
            </div>
            <h3 className="text-2xl font-axe mb-1">{song.title}</h3>
            <p className="text-gray-400 mb-4">{song.artist}</p>
            
            <div className="flex justify-between items-center mt-4">
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase
                ${song.difficulty === 'Fácil' ? 'bg-green-900 text-green-300' : 
                  song.difficulty === 'Médio' ? 'bg-yellow-900 text-yellow-300' : 'bg-red-900 text-red-300'}`}>
                {song.difficulty}
              </span>
              <span className="text-sm text-gray-500">{Math.floor(song.duration / 60)}:{(song.duration % 60).toString().padStart(2, '0')}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderResults = () => {
    if (!lastStats || !selectedSong) return null;
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white p-8 relative overflow-hidden">
        {/* Confetti Background effect would go here */}
        <div className="absolute inset-0 bg-gradient-to-t from-axe-purple/50 to-transparent"></div>
        
        <h2 className="text-6xl font-display text-white mb-2 z-10">RESULTADO</h2>
        <h3 className="text-3xl text-axe-yellow font-axe mb-10 z-10">{selectedSong.title}</h3>

        <div className="grid grid-cols-2 gap-8 w-full max-w-2xl z-10 mb-10">
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 text-center">
            <p className="text-gray-400 text-sm uppercase tracking-widest">Pontuação</p>
            <p className="text-5xl font-bold text-axe-blue mt-2">{lastStats.score.toLocaleString()}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 text-center">
            <p className="text-gray-400 text-sm uppercase tracking-widest">Maior Combo</p>
            <p className="text-5xl font-bold text-axe-green mt-2">{lastStats.maxCombo}</p>
          </div>
        </div>

        <div className="flex gap-8 text-xl font-bold z-10 mb-12">
            <div className="flex flex-col items-center">
                <span className="text-axe-purple">PERFECT</span>
                <span>{lastStats.hits.perfect}</span>
            </div>
            <div className="flex flex-col items-center">
                <span className="text-axe-green">GOOD</span>
                <span>{lastStats.hits.good}</span>
            </div>
            <div className="flex flex-col items-center">
               <span className="text-axe-yellow">BAD</span>
               <span>{lastStats.hits.bad}</span>
            </div>
            <div className="flex flex-col items-center">
               <span className="text-red-500">MISS</span>
               <span>{lastStats.hits.miss}</span>
            </div>
        </div>

        <button 
          onClick={() => setGameState(GameState.MENU)}
          className="bg-white text-black font-black text-xl px-10 py-4 rounded-full hover:scale-105 transition-transform z-10 shadow-lg"
        >
          VOLTAR AO MENU
        </button>
      </div>
    );
  };

  return (
    <>
      {gameState === GameState.MENU && renderMenu()}
      {gameState === GameState.SONG_SELECT && renderSongSelect()}
      {gameState === GameState.PLAYING && selectedSong && (
        <GameScreen 
          song={selectedSong}
          onEnd={(stats) => saveScore(stats, selectedSong)}
          onExit={() => setGameState(GameState.MENU)}
        />
      )}
      {gameState === GameState.RESULTS && renderResults()}
    </>
  );
}

export default App;