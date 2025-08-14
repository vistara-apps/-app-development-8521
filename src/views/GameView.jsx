import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Star } from 'lucide-react';
import { songs } from '../data/songs';
import Button from '../components/Button';
import Card from '../components/Card';
import Tile from '../components/Tile';

const GameView = () => {
  const [selectedSong, setSelectedSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameTime, setGameTime] = useState(0);
  const [score, setScore] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [combo, setCombo] = useState(0);
  const [activeTiles, setActiveTiles] = useState([]);
  const [gameStats, setGameStats] = useState({ hits: 0, misses: 0, totalNotes: 0 });
  const [isGameComplete, setIsGameComplete] = useState(false);
  const gameLoopRef = useRef();
  const startTimeRef = useRef();

  useEffect(() => {
    if (isPlaying && selectedSong) {
      startTimeRef.current = Date.now();
      gameLoopRef.current = setInterval(() => {
        const elapsed = Date.now() - startTimeRef.current;
        setGameTime(elapsed);
        
        // Check for new tiles to spawn
        const newTiles = selectedSong.noteChartData.filter(note => 
          note.time <= elapsed && 
          note.time > elapsed - 100 && // Small window to prevent duplicates
          !activeTiles.find(tile => tile.id === `${note.time}-${note.lane}`)
        );
        
        newTiles.forEach(note => {
          const tileId = `${note.time}-${note.lane}`;
          setActiveTiles(prev => [...prev, { ...note, id: tileId }]);
        });
        
        // End game when song is complete
        if (elapsed >= selectedSong.duration) {
          setIsPlaying(false);
          setIsGameComplete(true);
        }
      }, 50);
    } else {
      clearInterval(gameLoopRef.current);
    }
    
    return () => clearInterval(gameLoopRef.current);
  }, [isPlaying, selectedSong, activeTiles]);

  const handleTileHit = (tileId, hitAccuracy) => {
    setActiveTiles(prev => prev.filter(tile => tile.id !== tileId));
    
    const points = Math.round(hitAccuracy * 10);
    setScore(prev => prev + points + (combo * 10)); // Combo bonus
    setCombo(prev => prev + 1);
    
    setGameStats(prev => ({
      ...prev,
      hits: prev.hits + 1,
      totalNotes: prev.totalNotes + 1
    }));
    
    // Update accuracy
    const newHits = gameStats.hits + 1;
    const newTotal = gameStats.totalNotes + 1;
    setAccuracy((newHits / newTotal) * 100);
  };

  const handleTileMiss = (tileId) => {
    setActiveTiles(prev => prev.filter(tile => tile.id !== tileId));
    setCombo(0); // Reset combo on miss
    
    setGameStats(prev => ({
      ...prev,
      misses: prev.misses + 1,
      totalNotes: prev.totalNotes + 1
    }));
    
    // Update accuracy
    const newTotal = gameStats.totalNotes + 1;
    setAccuracy((gameStats.hits / newTotal) * 100);
  };

  const startGame = () => {
    setIsPlaying(true);
    setGameTime(0);
    setScore(0);
    setAccuracy(100);
    setCombo(0);
    setActiveTiles([]);
    setGameStats({ hits: 0, misses: 0, totalNotes: 0 });
    setIsGameComplete(false);
  };

  const resetGame = () => {
    setIsPlaying(false);
    setGameTime(0);
    setScore(0);
    setAccuracy(100);
    setCombo(0);
    setActiveTiles([]);
    setGameStats({ hits: 0, misses: 0, totalNotes: 0 });
    setIsGameComplete(false);
  };

  const getDifficultyColor = (level) => {
    if (level === 1) return 'text-green-400';
    if (level === 2) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getDifficultyText = (level) => {
    if (level === 1) return 'Easy';
    if (level === 2) return 'Medium';
    return 'Hard';
  };

  if (!selectedSong) {
    return (
      <div className="p-4 max-w-screen-md mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-text mb-2">Choose Your Rhythm</h2>
          <p className="text-text-muted">Select a song to start your musical journey</p>
        </div>
        
        <div className="space-y-4">
          {songs.map(song => (
            <Card key={song.songId} className="cursor-pointer hover:bg-surface/80 transition-colors">
              <div 
                className="flex items-center justify-between"
                onClick={() => setSelectedSong(song)}
              >
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-text">{song.title}</h3>
                  <p className="text-text-muted">{song.artist}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className={`text-sm font-medium ${getDifficultyColor(song.difficultyLevel)}`}>
                      {getDifficultyText(song.difficultyLevel)}
                    </span>
                    <span className="text-text-muted text-sm">{song.bpm} BPM</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {[...Array(song.difficultyLevel)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-accent fill-current" />
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full">
      {/* Game UI Overlay */}
      <div className="absolute top-0 left-0 right-0 z-10 p-4 bg-gradient-to-b from-bg/90 to-transparent">
        <div className="max-w-screen-md mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-lg text-text">{selectedSong.title}</h3>
              <p className="text-text-muted text-sm">{selectedSong.artist}</p>
            </div>
            <Button 
              variant="secondary" 
              size="sm"
              onClick={() => setSelectedSong(null)}
            >
              Back
            </Button>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex gap-4">
              <div>
                <span className="text-text-muted">Score: </span>
                <span className="text-accent font-bold">{score.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-text-muted">Combo: </span>
                <span className="text-primary font-bold">x{combo}</span>
              </div>
            </div>
            <div>
              <span className="text-text-muted">Accuracy: </span>
              <span className="text-text font-bold">{accuracy.toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Game Complete Overlay */}
      {isGameComplete && (
        <div className="absolute inset-0 bg-bg/95 flex items-center justify-center z-20">
          <Card className="max-w-sm w-full mx-4 text-center">
            <h3 className="text-2xl font-bold text-accent mb-4">Song Complete!</h3>
            <div className="space-y-2 mb-6">
              <div className="text-3xl font-bold text-text">{score.toLocaleString()}</div>
              <div className="text-text-muted">Final Score</div>
              <div className="flex justify-center gap-4 text-sm">
                <div>
                  <div className="font-bold text-text">{accuracy.toFixed(1)}%</div>
                  <div className="text-text-muted">Accuracy</div>
                </div>
                <div>
                  <div className="font-bold text-text">{gameStats.hits}</div>
                  <div className="text-text-muted">Hits</div>
                </div>
                <div>
                  <div className="font-bold text-text">{gameStats.misses}</div>
                  <div className="text-text-muted">Misses</div>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <Button onClick={resetGame} className="flex-1">
                <RotateCcw className="w-4 h-4" />
                Play Again
              </Button>
              <Button variant="secondary" onClick={() => setSelectedSong(null)} className="flex-1">
                Choose Song
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Game Area */}
      <div className="relative h-full bg-gradient-to-b from-bg via-bg/50 to-surface overflow-hidden">
        {/* Lane Guides */}
        <div className="absolute inset-0 flex">
          {[0, 1, 2, 3].map(lane => (
            <div key={lane} className="flex-1 border-r border-primary/10 last:border-r-0" />
          ))}
        </div>
        
        {/* Target Zone */}
        <div className="absolute bottom-20 left-0 right-0 h-20 bg-gradient-to-t from-accent/20 to-transparent border-t-2 border-accent/50" />
        
        {/* Active Tiles */}
        {activeTiles.map(tile => (
          <Tile
            key={tile.id}
            note={tile}
            onTap={(accuracy) => handleTileHit(tile.id, accuracy)}
            onMiss={() => handleTileMiss(tile.id)}
            gameSpeed={1}
          />
        ))}
      </div>

      {/* Game Controls */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-bg to-transparent">
        <div className="max-w-screen-md mx-auto">
          <div className="flex justify-center gap-4">
            {!isPlaying && !isGameComplete && (
              <Button onClick={startGame} variant="accent" className="px-8">
                <Play className="w-5 h-5" />
                Start Game
              </Button>
            )}
            {isPlaying && (
              <Button onClick={() => setIsPlaying(false)} variant="secondary">
                <Pause className="w-5 h-5" />
                Pause
              </Button>
            )}
            {!isPlaying && gameTime > 0 && !isGameComplete && (
              <Button onClick={() => setIsPlaying(true)} variant="primary">
                <Play className="w-5 h-5" />
                Resume
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameView;