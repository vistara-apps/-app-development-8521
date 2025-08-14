import React, { useState } from 'react';
import AppShell from './components/AppShell';
import GameView from './views/GameView';
import LeaderboardView from './views/LeaderboardView';
import ShopView from './views/ShopView';

function App() {
  const [currentView, setCurrentView] = useState('game');

  const renderCurrentView = () => {
    switch (currentView) {
      case 'game':
        return <GameView />;
      case 'leaderboard':
        return <LeaderboardView />;
      case 'shop':
        return <ShopView />;
      default:
        return <GameView />;
    }
  };

  return (
    <AppShell currentView={currentView} onViewChange={setCurrentView}>
      {renderCurrentView()}
    </AppShell>
  );
}

export default App;