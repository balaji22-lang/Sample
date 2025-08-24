import React from 'react';

function SongItem({ song, index, playSong, currentSong, isPlaying, playlist, playlistIndex }) {
  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Generate a human-friendly title from the file name as a fallback
  const computeDisplayTitle = () => {
    if (song?.title && typeof song.title === 'string' && song.title.trim().length > 0) {
      return song.title.trim().replace(/\s+/g, ' ');
    }
    if (!song?.src) return 'Unknown Title';
    try {
      const fileName = song.src.split('/').pop() || '';
      const nameWithoutExt = fileName.replace(/\.[^/.]+$/, '');
      const normalized = nameWithoutExt
        .replace(/[\-_]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      // Title case the words
      const titleCased = normalized
        .split(' ')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      return titleCased || 'Unknown Title';
    } catch (_) {
      return 'Unknown Title';
    }
  };

  const normalizeSpaces = (text) => {
    if (typeof text !== 'string') return '';
    return text.trim().replace(/\s+/g, ' ');
  };

  const displayTitle = computeDisplayTitle();
  const displayAlbum = normalizeSpaces(song?.album) || displayTitle;

  const handlePlay = () => {
    console.log('SongItem clicked:', song.title); // Debug log
    if (playlist && playlistIndex !== undefined) {
      playSong(song, playlist, playlistIndex);
    } else {
      playSong(song, [song], 0);
    }
  };

  return (
    <button 
      className="songItem" 
      onClick={handlePlay}
      style={{ cursor: 'pointer', border: 'none', background: 'none', width: '100%', textAlign: 'left' }}
    >
      <div className="songItem__info">
        <div className="songItem__number">{index + 1}</div>
        <img src={song.cover} alt={song.album} className="songItem__cover" />
        <div className="songItem__details">
          <p className="songItem__title">{displayTitle}</p>
          <p className="songItem__artist">{song.artist}</p>
        </div>
      </div>
      <div className="songItem__album">
        <p>{displayAlbum}</p>
      </div>
      <div className="songItem__duration">
        <p>{song.duration}</p>
      </div>
      {currentSong?.id === song.id && isPlaying && (
        <div className="songItem__playing">
          <i className="fas fa-volume-up"></i>
        </div>
      )}
    </button>
  );
}

export default SongItem;
