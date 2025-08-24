import React, { useState, useRef, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import Player from './components/Player';
import { musicData } from './data/musicData';
import './styles/App.css';

function App() {
  const [currentSong, setCurrentSong] = useState(musicData[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [currentPlaylist, setCurrentPlaylist] = useState(musicData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeView, setActiveView] = useState('home');
  const [recentlyPlayed, setRecentlyPlayed] = useState([]); // array of song ids, most recent first
  const [favourites, setFavourites] = useState([]); // store favourited song ids
  const [isShuffling, setIsShuffling] = useState(false);
  const [isRepeatOne, setIsRepeatOne] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  
  const audioRef = useRef(null);

  // Handle mobile menu toggle
  const toggleMobileMenu = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  // Close mobile menu on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMobileOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobileOpen && !event.target.closest('.sidebar') && !event.target.closest('.mobile-nav-toggle')) {
        setIsMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileOpen]);

  // Toggle body class for mobile sidebar
  useEffect(() => {
    if (isMobileOpen) {
      document.body.classList.add('sidebar-open');
    } else {
      document.body.classList.remove('sidebar-open');
    }

    return () => {
      document.body.classList.remove('sidebar-open');
    };
  }, [isMobileOpen]);

  useEffect(() => {
    const audio = audioRef.current;
    
    const setAudioData = () => {
      setDuration(audio.duration);
      setCurrentTime(audio.currentTime);
    };

    const setAudioTime = () => setCurrentTime(audio.currentTime);
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    if (audio) {
      audio.addEventListener('loadeddata', setAudioData);
      audio.addEventListener('timeupdate', setAudioTime);
      audio.volume = volume;
      audio.addEventListener('play', handlePlay);
      audio.addEventListener('pause', handlePause);
    }

    return () => {
      if (audio) {
        audio.removeEventListener('loadeddata', setAudioData);
        audio.removeEventListener('timeupdate', setAudioTime);
        audio.removeEventListener('play', handlePlay);
        audio.removeEventListener('pause', handlePause);
      }
    };
  }, [volume]);

  // Removed auto-load on currentSong to avoid interrupting play; playSong manages src & playback

  const playSong = (song, playlist = musicData, index = 0) => {
    // Update recently played: add to front, dedupe by id, keep last 12
    setRecentlyPlayed((prev) => {
      const next = [song.id, ...prev.filter((id) => id !== song.id)];
      return next.slice(0, 12);
    });
    setCurrentSong(song);
    setCurrentPlaylist(playlist);
    setCurrentIndex(index);
    setIsPlaying(true); // optimistic: reflect immediately in UI
    if (audioRef.current) {
      try {
        if (!audioRef.current.paused) audioRef.current.pause();
        audioRef.current.src = song.src;
        audioRef.current.currentTime = 0;
        const playPromise = audioRef.current.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise.then(() => setIsPlaying(true)).catch((err) => {
            console.log('Auto-play prevented:', err);
            setIsPlaying(false);
          });
        } else {
          setIsPlaying(true);
        }
      } catch (err) {
        console.log('Play failed:', err);
        setIsPlaying(false);
      }
    } else {
      setIsPlaying(true);
    }
  };

  const togglePlay = () => {
    if (!audioRef.current.src) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(error => {
        console.log('Play failed:', error);
        setIsPlaying(false);
      });
      setIsPlaying(true);
    }
  };

  const nextSong = () => {
    if (!currentPlaylist?.length) return;
    if (isRepeatOne) {
      // restart current song
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {});
      }
      setIsPlaying(true);
      return;
    }

    let nextIndex;
    if (isShuffling) {
      if (currentPlaylist.length === 1) {
        nextIndex = 0;
      } else {
        do {
          nextIndex = Math.floor(Math.random() * currentPlaylist.length);
        } while (nextIndex === currentIndex);
      }
    } else {
      nextIndex = (currentIndex + 1) % currentPlaylist.length;
    }

    const next = currentPlaylist[nextIndex];
    // add next song to Recently played
    setRecentlyPlayed((prev) => {
      const nextList = [next.id, ...prev.filter((id) => id !== next.id)];
      return nextList.slice(0, 12);
    });
    setCurrentSong(next);
    setCurrentIndex(nextIndex);
    if (audioRef.current) {
      audioRef.current.src = next.src;
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(error => {
        console.log('Auto-play prevented:', error);
        setIsPlaying(false);
      });
    }
    setIsPlaying(true);
  };

  const previousSong = () => {
    const prevIndex = currentIndex === 0 ? currentPlaylist.length - 1 : currentIndex - 1;
    const prev = currentPlaylist[prevIndex];
    setCurrentSong(prev);
    setCurrentIndex(prevIndex);
    if (audioRef.current) {
      audioRef.current.src = prev.src;
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(error => {
        console.log('Auto-play prevented:', error);
        setIsPlaying(false);
      });
    }
    setIsPlaying(true);
  };

  const seekTo = (time) => {
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const isFavourite = (song) => {
    if (!song) return false;
    return favourites.includes(song.id);
  };

  const toggleFavourite = (song) => {
    if (!song) return;
    setFavourites((prev) =>
      prev.includes(song.id)
        ? prev.filter((id) => id !== song.id)
        : [...prev, song.id]
    );
  };

  return (
    <div className="app">
      {/* Mobile Navigation Toggle */}
      <button className="mobile-nav-toggle" onClick={toggleMobileMenu}>
        <i className="fas fa-bars"></i>
      </button>

      <div className="app__body">
        <Sidebar 
          activeView={activeView} 
          setActiveView={setActiveView}
          isMobileOpen={isMobileOpen}
          onMobileToggle={toggleMobileMenu}
        />
        <MainContent 
          playSong={playSong}
          currentSong={currentSong}
          isPlaying={isPlaying}
          activeView={activeView}
          recentlyPlayed={recentlyPlayed.map(id => musicData.find(s => s.id === id)).filter(Boolean)}
          favourites={favourites.map(id => musicData.find(s => s.id === id)).filter(Boolean)}
        />
      </div>
      <Player
        currentSong={currentSong}
        isPlaying={isPlaying}
        togglePlay={togglePlay}
        nextSong={nextSong}
        previousSong={previousSong}
        isShuffling={isShuffling}
        onToggleShuffle={() => setIsShuffling(v => !v)}
        isRepeatOne={isRepeatOne}
        onToggleRepeatOne={() => setIsRepeatOne(v => !v)}
        currentTime={currentTime}
        duration={duration}
        seekTo={seekTo}
        volume={volume}
        setVolume={setVolume}
        isFavourite={isFavourite(currentSong)}
        onToggleFavourite={() => toggleFavourite(currentSong)}
      />
      <audio
        ref={audioRef}
        src={currentSong?.src}
        onEnded={nextSong}
        autoPlay
      />
    </div>
  );
}

export default App;
