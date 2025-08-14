import React, { useState, useEffect } from 'react';
import { Trophy, TrendingUp, Filter } from 'lucide-react';
import { songs } from '../data/songs';
import Button from '../components/Button';
import Card from '../components/Card';
import LeaderboardEntry from '../components/LeaderboardEntry';

// Mock leaderboard data - in a real app this would come from an API
const generateMockLeaderboard = () => {
  const usernames = [
    'RhythmMaster', 'BeatDragon', 'SyncQueen', 'TempoKing', 'MelodyNinja',
    'BassHunter', 'PulseRider', 'VibeChaser', 'SoundWave', 'EchoLord',
    'HarmonyHero', 'BeatBeast', 'TuneWarrior', 'MusicMage', 'SonicSpeed',
    'You', 'RhythmRebel', 'TapMaster', 'GrooveLord', 'AudioAce'
  ];
  
  const entries = [];
  songs.forEach(song => {
    usernames.forEach((username, index) => {
      const baseScore = Math.random() * 50000 + 10000;
      const accuracy = Math.random() * 30 + 70; // 70-100% accuracy
      entries.push({
        id: `${song.songId}-${index}`,
        username,
        songId: song.songId,
        songTitle: song.title,
        score: Math.round(baseScore),
        accuracy,
        timestamp: Date.now() - Math.random() * 86400000 * 7 // Last 7 days
      });
    });
  });
  
  return entries.sort((a, b) => b.score - a.score);
};

const LeaderboardView = () => {
  const [selectedSong, setSelectedSong] = useState('all');
  const [timeFilter, setTimeFilter] = useState('all');
  const [leaderboardData] = useState(generateMockLeaderboard());
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    let filtered = [...leaderboardData];
    
    // Filter by song
    if (selectedSong !== 'all') {
      filtered = filtered.filter(entry => entry.songId === parseInt(selectedSong));
    }
    
    // Filter by time (for this demo, we'll show all)
    // In a real app, you'd filter by actual timestamps
    
    // Sort by score and take top 50
    filtered = filtered.sort((a, b) => b.score - a.score).slice(0, 50);
    
    setFilteredData(filtered);
  }, [selectedSong, timeFilter, leaderboardData]);

  const getCurrentUserRank = () => {
    const userEntries = filteredData.filter(entry => entry.username === 'You');
    if (userEntries.length === 0) return null;
    
    const userEntry = userEntries[0];
    const rank = filteredData.findIndex(entry => entry.id === userEntry.id) + 1;
    return { rank, entry: userEntry };
  };

  const userRank = getCurrentUserRank();

  return (
    <div className="p-4 max-w-screen-md mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-text mb-2 flex items-center gap-2">
          <Trophy className="w-7 h-7 text-accent" />
          Leaderboards
        </h2>
        <p className="text-text-muted">Compete with players worldwide</p>
      </div>

      {/* User's Best Rank */}
      {userRank && (
        <Card className="mb-6 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/30">
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp className="w-5 h-5 text-accent" />
            <h3 className="font-bold text-text">Your Best Performance</h3>
          </div>
          <LeaderboardEntry 
            entry={userRank.entry} 
            rank={userRank.rank} 
            isCurrentUser={true}
          />
        </Card>
      )}

      {/* Filters */}
      <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
        <div className="flex gap-2 min-w-fit">
          <select
            value={selectedSong}
            onChange={(e) => setSelectedSong(e.target.value)}
            className="bg-surface border border-primary/30 rounded-lg px-3 py-2 text-text text-sm min-w-32"
          >
            <option value="all">All Songs</option>
            {songs.map(song => (
              <option key={song.songId} value={song.songId}>
                {song.title}
              </option>
            ))}
          </select>
          
          <select
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
            className="bg-surface border border-primary/30 rounded-lg px-3 py-2 text-text text-sm min-w-24"
          >
            <option value="all">All Time</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
        </div>
      </div>

      {/* Leaderboard List */}
      <div className="space-y-2">
        {filteredData.length === 0 ? (
          <Card className="text-center py-8">
            <div className="text-text-muted">
              <Filter className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No entries found for the selected filters.</p>
            </div>
          </Card>
        ) : (
          filteredData.map((entry, index) => (
            <LeaderboardEntry
              key={entry.id}
              entry={entry}
              rank={index + 1}
              isCurrentUser={entry.username === 'You'}
            />
          ))
        )}
      </div>

      {/* Load More Button */}
      {filteredData.length >= 50 && (
        <div className="mt-6 text-center">
          <Button variant="secondary">
            Load More Results
          </Button>
        </div>
      )}
    </div>
  );
};

export default LeaderboardView;