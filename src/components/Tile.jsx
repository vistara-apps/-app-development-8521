import React, { useEffect, useState } from 'react';

const Tile = ({ note, onTap, onMiss, gameSpeed = 1 }) => {
  const [position, setPosition] = useState(-100);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const startTime = Date.now();
    const fallDuration = 2000 / gameSpeed; // 2 seconds adjusted by game speed
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = elapsed / fallDuration;
      
      if (progress >= 1) {
        // Tile has reached the bottom without being tapped
        setIsVisible(false);
        onMiss();
        return;
      }
      
      // Calculate position based on screen height
      const newPosition = -100 + (progress * (window.innerHeight + 200));
      setPosition(newPosition);
      
      if (isVisible) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [gameSpeed, onMiss, isVisible]);

  const handleTap = (e) => {
    e.preventDefault();
    if (isVisible) {
      setIsVisible(false);
      
      // Calculate accuracy based on position (closer to bottom is better)
      const screenHeight = window.innerHeight;
      const targetZone = screenHeight - 150; // Target zone near bottom
      const accuracy = Math.max(0, 100 - Math.abs(position - targetZone) / 2);
      
      onTap(accuracy);
    }
  };

  if (!isVisible) return null;

  const laneWidth = window.innerWidth / 4;
  const leftPosition = note.lane * laneWidth + (laneWidth - 64) / 2; // 64px is tile width

  return (
    <div
      className={`tile tile-${note.type}`}
      style={{
        left: `${leftPosition}px`,
        top: `${position}px`,
        transform: isVisible ? 'scale(1)' : 'scale(0)',
      }}
      onClick={handleTap}
      onTouchStart={handleTap}
    >
      {note.type === 'special' && (
        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-pink-400 to-red-600 animate-pulse" />
      )}
    </div>
  );
};

export default Tile;