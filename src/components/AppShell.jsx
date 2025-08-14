import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Music, Trophy, ShoppingBag } from 'lucide-react';

const AppShell = ({ children, currentView, onViewChange }) => {
  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Header */}
      <header className="bg-surface border-b border-primary/20 p-4">
        <div className="max-w-screen-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Music className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-text">RhythmVerse</h1>
          </div>
          <ConnectButton />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-surface border-t border-primary/20 p-4">
        <div className="max-w-screen-md mx-auto">
          <div className="flex justify-around">
            <button
              onClick={() => onViewChange('game')}
              className={`flex flex-col items-center gap-1 p-3 rounded-lg transition-colors ${
                currentView === 'game' ? 'bg-primary/20 text-primary' : 'text-text-muted hover:text-text'
              }`}
            >
              <Music className="w-6 h-6" />
              <span className="text-xs font-medium">Play</span>
            </button>
            <button
              onClick={() => onViewChange('leaderboard')}
              className={`flex flex-col items-center gap-1 p-3 rounded-lg transition-colors ${
                currentView === 'leaderboard' ? 'bg-primary/20 text-primary' : 'text-text-muted hover:text-text'
              }`}
            >
              <Trophy className="w-6 h-6" />
              <span className="text-xs font-medium">Leaderboard</span>
            </button>
            <button
              onClick={() => onViewChange('shop')}
              className={`flex flex-col items-center gap-1 p-3 rounded-lg transition-colors ${
                currentView === 'shop' ? 'bg-primary/20 text-primary' : 'text-text-muted hover:text-text'
              }`}
            >
              <ShoppingBag className="w-6 h-6" />
              <span className="text-xs font-medium">Shop</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default AppShell;