import React, { useState } from 'react';
import '../styles/Player.css';

function Player({
  currentSong,
  isPlaying,
  togglePlay,
  nextSong,
  previousSong,
  isShuffling,
  onToggleShuffle,
  isRepeatOne,
  onToggleRepeatOne,
  currentTime,
  duration,
  seekTo,
  volume,
  setVolume,
  isFavourite,
  onToggleFavourite
}) {
  const [previousVolume, setPreviousVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleProgressClick = (e) => {
    const progressBar = e.currentTarget;
    const clickX = e.nativeEvent.offsetX;
    const width = progressBar.offsetWidth;
    const newTime = (clickX / width) * duration;
    seekTo(newTime);
  };

  const toggleMute = () => {
    if (isMuted) {
      setVolume(previousVolume);
      setIsMuted(false);
    } else {
      setPreviousVolume(volume);
      setVolume(0);
      setIsMuted(true);
    }
  };

  const getVolumeIcon = () => {
    if (isMuted || volume === 0) return 'fa-volume-mute';
    if (volume < 0.3) return 'fa-volume-off';
    if (volume < 0.7) return 'fa-volume-down';
    return 'fa-volume-up';
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (newVolume > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  return (
    <div className="player">
      <div className="player__left">
        <img
          className="player__albumLogo"
          src={currentSong?.cover}
          alt={currentSong?.album}
        />
        <div className="player__songInfo">
          <h4>{currentSong?.title}</h4>
          <p>{currentSong?.artist}</p>
        </div>
      </div>

      <div className="player__center">
        <div className="player__controls">
          <i className={`fas fa-random ${isShuffling ? 'is-active' : ''}`} onClick={onToggleShuffle}></i>
          <i className="fas fa-step-backward" onClick={previousSong}></i>
          <button
            className="player__playButton"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            <i className={`fas ${isPlaying ? 'fa-pause-circle' : 'fa-play-circle'}`}></i>
          </button>
          <i className="fas fa-step-forward" onClick={nextSong}></i>
          <i className={`fas fa-redo ${isRepeatOne ? 'is-active' : ''}`} onClick={onToggleRepeatOne}></i>
        </div>
        <div className="player__progress">
          <span className="player__time">{formatTime(currentTime)}</span>
          <div className="player__progressBar" onClick={handleProgressClick}>
            <div
              className="player__progressFill"
              style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
            ></div>
          </div>
          <span className="player__time">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="player__right">
        <button className="player__favBtn" aria-label="Favourite" onClick={onToggleFavourite}>
          <i className={`${isFavourite ? 'fas' : 'far'} fa-heart`}></i>
        </button>
        <div className="player__volume" data-volume={`${Math.round((isMuted ? 0 : volume) * 100)}%`}>
          <button 
            className="player__volumeBtn" 
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            <i className={`fas ${getVolumeIcon()}`}></i>
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="player__volumeSlider"
            aria-label="Volume"
            style={{
              '--volume-level': `${Math.round((isMuted ? 0 : volume) * 100)}`
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default Player;
