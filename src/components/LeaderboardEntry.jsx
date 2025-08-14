import React from 'react';
import { Trophy, Star, Target } from 'lucide-react';

const LeaderboardEntry = ({ entry, rank, isCurrentUser = false }) => {
  const getRankIcon = (rank) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-yellow-500" />;
    if (rank === 2) return <Trophy className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Trophy className="w-5 h-5 text-amber-600" />;
    return <span className="w-5 h-5 flex items-center justify-center text-text-muted font-bold text-sm">#{rank}</span>;
  };

  return (
    <div className={`flex items-center gap-4 p-4 rounded-lg border transition-colors ${
      isCurrentUser 
        ? 'bg-primary/10 border-primary/50' 
        : 'bg-surface/50 border-primary/20 hover:bg-surface/70'
    }`}>
      <div className="flex-shrink-0">
        {getRankIcon(rank)}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-text truncate">
          {entry.username}
          {isCurrentUser && <span className="text-accent ml-2">(You)</span>}
        </div>
        <div className="text-text-muted text-sm">
          {entry.songTitle}
        </div>
      </div>
      
      <div className="flex flex-col items-end gap-1">
        <div className="font-bold text-lg text-accent">
          {entry.score.toLocaleString()}
        </div>
        <div className="flex items-center gap-1 text-text-muted text-sm">
          <Target className="w-3 h-3" />
          <span>{entry.accuracy.toFixed(1)}%</span>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardEntry;