import React, { useMemo, useState } from 'react';
import SongItem from './SongItem';
import { musicData } from '../data/musicData';
import '../styles/MainContent.css';

function MainContent({ playSong, currentSong, isPlaying, activeView, favourites = [], recentlyPlayed = [] }) {
  const [searchQuery, setSearchQuery] = useState('');
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const searchResults = useMemo(() => {
    if (!normalizedQuery) return [];
    return musicData.filter((song) => {
      const hay = `${song.title} ${song.artist} ${song.album}`.toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [normalizedQuery]);
  const renderHomeView = () => (
    <div className="main__content">
      <div className="main__body">
        

        <div className="main__quickPicks">
          <h2>Recently played</h2>
          <div className="main__quickPicksGrid">
            {(recentlyPlayed.length ? recentlyPlayed : musicData.slice(0, 6)).map((song, index) => (
              <div 
                key={`${song.id}-${index}`}
                className="quickPick__item"
                onClick={() => playSong(song, musicData, musicData.findIndex(s => s.id === song.id))}
              >
                <img src={song.cover} alt={song.album} />
                <span>{song.title}</span>
              </div>
            ))}
          </div>
        </div>



        <div className="main__section">
          <h2>Popular songs</h2>
          <div className="main__songsList">
            {musicData.map((song, index) => (
              <SongItem
                key={song.id}
                song={song}
                index={index}
                playSong={playSong}
                currentSong={currentSong}
                isPlaying={isPlaying}
                playlist={musicData}
                playlistIndex={index}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderSearchView = () => (
    <div className="main__content">
      <div className="main__body">
        <h1>Search</h1>
        <div className="search__container">
          <div className="search__inputContainer">
            <i className="fas fa-search"></i>
            <input 
              type="text" 
              placeholder="What do you want to listen to?"
              className="search__input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        {normalizedQuery ? (
          <div className="main__section">
            <h2>Results</h2>
            {searchResults.length === 0 ? (
              <p style={{ color: '#b3b3b3' }}>No matches found.</p>
            ) : (
              <div className="main__songsList">
                {searchResults.map((song, index) => (
                  <SongItem
                    key={song.id}
                    song={song}
                    index={index}
                    playSong={playSong}
                    currentSong={currentSong}
                    isPlaying={isPlaying}
                    playlist={searchResults}
                    playlistIndex={index}
                  />
                ))}
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );

  const renderLibraryView = () => (
    <div className="main__content">
      <div className="main__body">
        <h1>Favourites</h1>
        <div className="main__section">
          {favourites.length === 0 ? (
            <p style={{ color: '#b3b3b3', marginTop: '16px' }}>No favourites yet. Tap the heart to add one.</p>
          ) : (
            <div className="main__songsList">
              {favourites.map((song, index) => (
                <SongItem
                  key={song.id}
                  song={song}
                  index={index}
                  playSong={playSong}
                  currentSong={currentSong}
                  isPlaying={isPlaying}
                  playlist={favourites}
                  playlistIndex={index}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="main">
      {activeView === 'home' && renderHomeView()}
      {activeView === 'search' && renderSearchView()}
      {activeView === 'library' && renderLibraryView()}
    </div>
  );
}

export default MainContent;
