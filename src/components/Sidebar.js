import React from 'react';
import '../styles/Sidebar.css';

function Sidebar({ activeView, setActiveView, isMobileOpen, onMobileToggle }) {
  const menuItems = [
    { icon: 'fas fa-home', label: 'Home', view: 'home' },
    { icon: 'fas fa-search', label: 'Search', view: 'search' },
    { icon: 'fas fa-heart', label: 'Favourites', view: 'library' }
  ];

  const playlists = [
  ];

  return (
    <>
      {/* Mobile Navigation Overlay */}
      <div 
        className={`sidebar__overlay ${isMobileOpen ? 'sidebar__overlay--active' : ''}`}
        onClick={onMobileToggle}
      />
      
      {/* Sidebar */}
      <div className={`sidebar ${isMobileOpen ? 'sidebar--mobile-open' : ''}`}>
        <div className="sidebar__top">
          <img
            className="sidebar__logo"
            src="https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg"
            alt="Spotify"
          />
        </div>

        <div className="sidebar__menu">
          {menuItems.map((item) => (
            <div
              key={item.view}
              className={`sidebar__option ${activeView === item.view ? 'sidebar__option--active' : ''}`}
              onClick={() => {
                setActiveView(item.view);
                // Close mobile menu after selection on mobile
                if (window.innerWidth <= 768) {
                  onMobileToggle();
                }
              }}
            >
              <i className={item.icon}></i>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Sidebar;
