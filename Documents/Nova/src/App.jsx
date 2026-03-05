import React, { useState, useEffect, useRef } from 'react';
import {
  Home as HomeIcon,
  Search as SearchIcon,
  Library,
  Plus,
  Heart,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  Volume2,
  VolumeX,
  ListMusic,
  MonitorSpeaker,
  MoreHorizontal,
  X,
  Music,
  Download,
  Menu,
  ChevronDown,
  ArrowLeft,
  X as CloseIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { searchSongs, getTopSongs } from './utils/saavn';
import { searchYouTube } from './utils/youtube';
import { useAuth } from './firebase/AuthContext';
import { createPlaylist, listenToUserPlaylists, addSongToPlaylist, listenToLikedSongs, toggleLikedSong } from './firebase/playlists';
import './App.css';

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState(null);
  const [activeScreen, setActiveScreen] = useState('home');
  // Mobile sidebar toggle state
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobilePlayerOpen, setIsMobilePlayerOpen] = useState(false);
  const [profileDrawerOpen, setProfileDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [topSongs, setTopSongs] = useState([]);
  const [searchType, setSearchType] = useState('music'); // 'music' or 'video'
  const [likedSongs, setLikedSongs] = useState([]);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [userPlaylists, setUserPlaylists] = useState([]);
  const [isPlaylistPromptOpen, setIsPlaylistPromptOpen] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [selectedPlaylist, setSelectedPlaylist] = useState(null); // For Playlist View Screen
  const [addMenuTrack, setAddMenuTrack] = useState(null);
  const [isVideoOverlayOpen, setIsVideoOverlayOpen] = useState(false);
  const [songQueue, setSongQueue] = useState([]);
  const [queueIndex, setQueueIndex] = useState(-1);
  const [autoplayEnabled, setAutoplayEnabled] = useState(true);

  const { currentUser, login, logout } = useAuth();

  const audioRef = useRef(new Audio());

  // Sync liked songs — Firebase when logged in, localStorage as fallback
  useEffect(() => {
    if (currentUser) {
      const unsubscribe = listenToLikedSongs(currentUser.uid, (songs) => {
        setLikedSongs(songs);
      });
      return () => unsubscribe();
    } else {
      // Load from localStorage for non-logged-in users
      const saved = localStorage.getItem('likedSongs');
      if (saved) setLikedSongs(JSON.parse(saved));
    }
  }, [currentUser]);

  // Save to localStorage as backup
  useEffect(() => {
    if (!currentUser) {
      localStorage.setItem('likedSongs', JSON.stringify(likedSongs));
    }
  }, [likedSongs, currentUser]);

  // Init Top Songs
  useEffect(() => {
    const fetchTopSongs = async () => {
      const results = await getTopSongs();
      setTopSongs(results);
      if (results.length > 0 && !currentSong) {
        setCurrentSong(results[0]);
      }
    };
    fetchTopSongs();
  }, []);

  // Sync User Playlists
  useEffect(() => {
    if (currentUser) {
      const unsubscribe = listenToUserPlaylists(currentUser.uid, (playlists) => {
        setUserPlaylists(playlists);
      });
      return () => unsubscribe();
    } else {
      setUserPlaylists([]);
    }
  }, [currentUser]);

  // Handle Audio Logic
  useEffect(() => {
    if (currentSong && currentSong.url) {
      audioRef.current.src = currentSong.url;
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Play failed", e));
      }
    }
  }, [currentSong]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play().catch(e => console.error("Play failed", e));
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    audioRef.current.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  useEffect(() => {
    const audio = audioRef.current;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => {
      // Autoplay: play next song from queue
      if (autoplayEnabled && songQueue.length > 0) {
        const nextIdx = queueIndex + 1;
        if (nextIdx < songQueue.length) {
          setQueueIndex(nextIdx);
          setCurrentSong(songQueue[nextIdx]);
          setIsPlaying(true);
          // If running low on queue, fetch more
          if (nextIdx >= songQueue.length - 2) {
            fetchMoreSimilar(songQueue[nextIdx]);
          }
        } else {
          // Queue exhausted, fetch more based on last song
          fetchMoreSimilar(songQueue[songQueue.length - 1]);
        }
      } else {
        setIsPlaying(false);
      }
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [autoplayEnabled, songQueue, queueIndex]);

  // Media Session API for lock-screen controls
  useEffect(() => {
    if (!currentSong || currentSong.isYouTube) return;
    if ('mediaSession' in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: currentSong.title || 'Unknown Title',
        artist: currentSong.artist || 'Unknown Artist',
        album: currentSong.album || 'Nova Music',
        artwork: [
          { src: currentSong.cover, sizes: '512x512', type: 'image/jpeg' }
        ]
      });

      navigator.mediaSession.setActionHandler('play', () => setIsPlaying(true));
      navigator.mediaSession.setActionHandler('pause', () => setIsPlaying(false));
      navigator.mediaSession.setActionHandler('previoustrack', () => {
        // Play previous song from topSongs if available
        const idx = topSongs.findIndex(s => s.id === currentSong.id);
        if (idx > 0) { setCurrentSong(topSongs[idx - 1]); setIsPlaying(true); }
      });
      navigator.mediaSession.setActionHandler('nexttrack', () => {
        // Play next song from topSongs if available
        const idx = topSongs.findIndex(s => s.id === currentSong.id);
        if (idx >= 0 && idx < topSongs.length - 1) { setCurrentSong(topSongs[idx + 1]); setIsPlaying(true); }
      });
    }
  }, [currentSong, topSongs]);

  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim().length > 2) {
      setIsSearching(true);
      const results = searchType === 'music'
        ? await searchSongs(query)
        : await searchYouTube(query);
      setSearchResults(results);
      setIsSearching(false);
    } else {
      setSearchResults([]);
    }
  };

  // Fetch similar songs to keep the queue filled
  const fetchMoreSimilar = async (song) => {
    if (!song || song.isYouTube) return;
    const query = song.artist && song.artist !== 'Unknown Artist'
      ? song.artist
      : song.title;
    const results = await searchSongs(query);
    const filtered = results.filter(s => s.id !== song.id && s.url);
    if (filtered.length > 0) {
      setSongQueue(prev => {
        const existingIds = new Set(prev.map(s => s.id));
        const newSongs = filtered.filter(s => !existingIds.has(s.id));
        return [...prev, ...newSongs];
      });
    }
  };

  const selectSong = (song) => {
    if (song.isYouTube) {
      setIsPlaying(false);
      audioRef.current.pause();
      setCurrentSong(song);
      setIsVideoOverlayOpen(true);
      return;
    }
    setIsVideoOverlayOpen(false);
    setCurrentSong(song);
    setIsPlaying(true);

    // Build a queue from context
    if (searchResults.length > 0) {
      const queue = searchResults.filter(s => !s.isYouTube && s.url);
      const idx = queue.findIndex(s => s.id === song.id);
      setSongQueue(queue);
      setQueueIndex(idx >= 0 ? idx : 0);
    } else if (topSongs.length > 0) {
      const idx = topSongs.findIndex(s => s.id === song.id);
      setSongQueue(topSongs.filter(s => s.url));
      setQueueIndex(idx >= 0 ? idx : 0);
    } else {
      setSongQueue([song]);
      setQueueIndex(0);
    }

    // Pre-fetch similar songs for autoplay
    fetchMoreSimilar(song);
  };

  const downloadSong = async (song) => {
    if (!song || !song.url || song.isYouTube) {
      alert("This song cannot be downloaded.");
      return;
    }
    try {
      const toastEl = document.createElement('div');
      toastEl.style.cssText = 'position:fixed;bottom:100px;left:50%;transform:translateX(-50%);background:#1ed760;color:black;padding:12px 24px;border-radius:24px;font-weight:700;z-index:99999;font-size:0.9rem;';
      toastEl.textContent = '⬇️ Downloading...';
      document.body.appendChild(toastEl);

      const response = await fetch(song.url);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${song.title} - ${song.artist || 'Nova Music'}.mp3`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      toastEl.textContent = '✅ Downloaded!';
      setTimeout(() => document.body.removeChild(toastEl), 2000);
    } catch (e) {
      alert("Download failed. The song may be restricted.");
    }
  };

  const playNext = () => {
    if (songQueue.length === 0) return;
    const nextIdx = queueIndex + 1;
    if (nextIdx < songQueue.length) {
      setQueueIndex(nextIdx);
      setCurrentSong(songQueue[nextIdx]);
      setIsPlaying(true);
      if (nextIdx >= songQueue.length - 2) {
        fetchMoreSimilar(songQueue[nextIdx]);
      }
    }
  };

  const playPrev = () => {
    if (songQueue.length === 0) return;
    const prevIdx = queueIndex - 1;
    if (prevIdx >= 0) {
      setQueueIndex(prevIdx);
      setCurrentSong(songQueue[prevIdx]);
      setIsPlaying(true);
    } else {
      // Restart current song
      audioRef.current.currentTime = 0;
      setIsPlaying(true);
    }
  };

  const toggleLike = async (song) => {
    if (!song) return;
    if (currentUser) {
      // Cloud sync
      try {
        await toggleLikedSong(currentUser.uid, song);
      } catch (e) {
        console.error('Failed to toggle like:', e);
      }
    } else {
      // Local only
      setLikedSongs(prev => {
        const isLiked = prev.find(s => s.id === song.id);
        if (isLiked) {
          return prev.filter(s => s.id !== song.id);
        } else {
          return [...prev, song];
        }
      });
    }
  };

  const isSongLiked = (songId) => {
    return likedSongs.some(s => s.id === songId);
  };

  const handleProgressChange = (e) => {
    const newTime = (e.target.value / 100) * duration;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleCreatePlaylist = async () => {
    if (!newPlaylistName.trim()) {
      alert("Please enter a playlist name.");
      return;
    }
    if (!currentUser) {
      const wantsLogin = window.confirm("You need to log in to create playlists. Log in now?");
      if (wantsLogin) {
        try {
          await login();
        } catch (e) {
          alert("Login failed. Please try again.");
        }
      }
      return;
    }
    try {
      await createPlaylist(currentUser.uid, newPlaylistName);
      setNewPlaylistName('');
      setIsPlaylistPromptOpen(false);
    } catch (e) {
      alert("Failed to create playlist: " + e.message);
    }
  };

  const handleAddToPlaylist = async (playlistId, track) => {
    try {
      await addSongToPlaylist(playlistId, track);
      setAddMenuTrack(null);
    } catch (e) {
      alert("Failed to add song");
    }
  };

  const openPlaylist = (playlist) => {
    setSelectedPlaylist(playlist);
    setActiveScreen('playlist-view');
  };

  // Helper Components
  const AuthUI = () => {
    const handleLogin = async () => {
      try {
        await login();
      } catch (error) {
        console.error("Login popup failed:", error);
        alert("Login failed! (If you are on an unverified domain like Vercel, setup Firebase Authorized Domains first)");
      }
    };

    if (currentUser) {
      return (
        <div className="user-profile-container">
          <img src={currentUser.photoURL} alt="" className="user-avatar-img" />
          <button className="logout-btn" onClick={logout}>Sign Out</button>
        </div>
      );
    }
    return <button className="login-btn" onClick={handleLogin}>Log In with Google</button>;
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        {/* Overlay for closing sidebar on mobile */}
        {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}
        <div className="logo-section" onClick={() => { setActiveScreen('home'); setSidebarOpen(false); }}>
          <img src="/logo.png" alt="Nova Logo" className="logo-img" />
          <span className="logo-text">Nova</span>
        </div>
        <div className="sidebar-section main-nav">
          <nav>
            <button
              onClick={() => { setActiveScreen('home'); setSidebarOpen(false); }}
              className={`nav-item ${activeScreen === 'home' ? 'active' : ''}`}
            >
              <HomeIcon size={24} />
              <span>Home</span>
            </button>
            <button
              onClick={() => { setActiveScreen('search'); setSidebarOpen(false); }}
              className={`nav-item ${activeScreen === 'search' ? 'active' : ''}`}
            >
              <SearchIcon size={24} />
              <span>Search</span>
            </button>
          </nav>
        </div>

        <div className="sidebar-section library-section">
          <header className="library-header">
            <div className="library-title">
              <Library size={24} />
              <span>Your Library</span>
            </div>
            <div className="library-actions">
              <button onClick={() => currentUser ? setIsPlaylistPromptOpen(true) : login()}>
                <Plus size={20} />
              </button>
            </div>
          </header>

          <div className="library-pills">
            <span>Playlists</span>
            <span>Artists</span>
          </div>

          <div className="playlist-list">
            <div
              className={`playlist-item liked-songs ${activeScreen === 'liked' ? 'active' : ''}`}
              onClick={() => { setActiveScreen('liked'); setSidebarOpen(false); }}
            >
              <div className="playlist-icon-gradient">
                <Heart size={16} fill="white" />
              </div>
              <div className="playlist-info">
                <span className="playlist-name">Liked Songs</span>
                <span className="playlist-details">Playlist • {likedSongs.length} songs</span>
              </div>
            </div>

            {userPlaylists.map((playlist) => (
              <div
                key={playlist.id}
                className={`playlist-item ${activeScreen === 'playlist-view' && selectedPlaylist?.id === playlist.id ? 'active' : ''}`}
                onClick={() => { openPlaylist(playlist); setSidebarOpen(false); }}
              >
                <div className="playlist-icon-square">
                  <Music size={20} />
                </div>
                <div className="playlist-info">
                  <span className="playlist-name">{playlist.name}</span>
                  <span className="playlist-details">Playlist • {playlist.tracks?.length || 0} songs</span>
                </div>
              </div>
            ))}

            {topSongs.slice(0, 3).map((song, i) => (
              <div key={i} className="playlist-item" onClick={() => { selectSong(song); setSidebarOpen(false); }}>
                <img src={song.cover} alt="" className="playlist-thumb-img" />
                <div className="playlist-info">
                  <span className="playlist-name">{song.title}</span>
                  <span className="playlist-details">Song • {song.artist}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main View */}
      <main className="main-view">
        <header className={`top-bar glass-morphism ${activeScreen}-header`}>
          <div className="top-bar-left">
            <div className="nav-arrows desktop-only">
              <button className="arrow-btn" onClick={() => setActiveScreen('home')}>&lt;</button>
              <button className="arrow-btn">&gt;</button>
            </div>

            {/* Mobile Home Filters */}
            {activeScreen === 'home' && (
              <div className="mobile-home-filters mobile-only">
                {currentUser ? (
                  <img src={currentUser.photoURL} alt="" className="mobile-avatar" onClick={() => setProfileDrawerOpen(true)} />
                ) : (
                  <button className="mobile-avatar-placeholder" onClick={() => setProfileDrawerOpen(true)}>H</button>
                )}
                <button className="filter-chip active">All</button>
                <button className="filter-chip">Music</button>
                <button className="filter-chip">Podcasts</button>
              </div>
            )}

            {/* Search Input Layout */}
            {activeScreen === 'search' && (
              <div className="search-header-container">
                <button className="mobile-back-btn mobile-only" onClick={() => { setActiveScreen('home'); setSearchQuery(''); }}>
                  <ArrowLeft size={24} />
                </button>
                <div className="search-input-wrapper">
                  <SearchIcon size={20} className="search-icon-inside desktop-only" />
                  <input
                    type="text"
                    placeholder="What do you want to listen to?"
                    value={searchQuery}
                    onChange={handleSearch}
                    autoFocus
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="clear-search">
                      <X size={20} />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
          <div className="user-actions desktop-only">
            <button className="upgrade-btn">Explore Premium</button>
            <AuthUI />
          </div>
        </header>

        <section className="content-section">
          <AnimatePresence mode="wait">
            {activeScreen === 'home' ? (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <h2 className="section-title desktop-only">Trending Now</h2>
                <div className="recent-grid">
                  {topSongs.slice(0, 8).map((song) => (
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      key={song.id}
                      className="recent-card"
                      onClick={() => selectSong(song)}
                    >
                      <img src={song.cover} alt={song.title} />
                      <span className="truncate">{song.title}</span>
                      <button className="play-button-small">
                        {isPlaying && currentSong?.id === song.id ? <Pause size={20} fill="black" /> : <Play size={20} fill="black" />}
                      </button>
                    </motion.div>
                  ))}
                </div>

                <h2 className="section-title">Your Top Mixes</h2>
                <div className="recent-grid">
                  {topSongs.slice(6, 12).map((song) => (
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      key={`${song.id}-mix`}
                      className="recent-card"
                      onClick={() => selectSong(song)}
                    >
                      <img src={song.cover} alt={song.title} />
                      <span className="truncate">{song.title}</span>
                      <button className="play-button-small">
                        {isPlaying && currentSong?.id === song.id ? <Pause size={20} fill="black" /> : <Play size={20} fill="black" />}
                      </button>
                    </motion.div>
                  ))}
                </div>

                <h2 className="section-title">Jump back in</h2>
                <div className="album-grid">
                  {topSongs.slice(8, 20).map((song) => (
                    <motion.div
                      whileHover={{ y: -5 }}
                      key={`${song.id}-new`}
                      className="album-card"
                      onClick={() => selectSong(song)}
                    >
                      <div className="album-artwork">
                        <img src={song.cover} alt={song.title} />
                        <button className="play-button-large" onClick={(e) => { e.stopPropagation(); selectSong(song); }}>
                          <Play size={24} fill="black" />
                        </button>
                      </div>
                      <div className="card-footer">
                        <div className="card-text">
                          <h3>{song.title}</h3>
                          <p>{song.artist}</p>
                        </div>
                        {currentUser && (
                          <button
                            className="add-to-playlist-mini"
                            onClick={(e) => { e.stopPropagation(); setAddMenuTrack(addMenuTrack === song.id ? null : song.id); }}
                          >
                            <Plus size={16} />
                            {addMenuTrack === song.id && (
                              <div className="add-playlist-menu">
                                <p className="menu-title">Add to Playlist</p>
                                {userPlaylists.map(p => (
                                  <button key={p.id} onClick={(e) => { e.stopPropagation(); handleAddToPlaylist(p.id, song); }} className="menu-item">
                                    {p.name}
                                  </button>
                                ))}
                                {userPlaylists.length === 0 && <p className="menu-item-empty">No playlists yet</p>}
                              </div>
                            )}
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : activeScreen === 'search' ? (
              <motion.div
                key="search"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="search-header-flex">
                  <h2 className="section-title">{searchQuery ? 'Results' : 'Browse all'}</h2>
                  <div className="search-type-toggle">
                    <button
                      className={`toggle-btn ${searchType === 'music' ? 'active' : ''}`}
                      onClick={() => {
                        setSearchType('music');
                        setSearchResults([]);
                        setSearchQuery('');
                      }}
                    >
                      Music
                    </button>
                    <button
                      className={`toggle-btn ${searchType === 'video' ? 'active' : ''}`}
                      onClick={() => {
                        setSearchType('video');
                        setSearchResults([]);
                        setSearchQuery('');
                      }}
                    >
                      Videos (YouTube)
                    </button>
                  </div>
                </div>
                {searchQuery ? (
                  <div className="search-results">
                    {isSearching ? (
                      <div className="loading-spinner">Searching...</div>
                    ) : (
                      <div className="song-list-container">
                        {searchResults.length > 0 ? searchResults.map((item, index) => (
                          <div
                            key={item.id}
                            className={`song-row ${currentSong?.id === item.id ? 'active' : ''}`}
                            onClick={() => selectSong(item)}
                          >
                            <div className="song-main-info" style={{ width: '100%' }}>
                              <img src={item.cover} alt="" className="song-row-thumb" />
                              <div className="song-row-details" style={{ flex: 1 }}>
                                <span className="song-row-title">{item.title}</span>
                                <span className="song-row-artist">{item.artist || 'Unknown Artist'}</span>
                              </div>
                              <button
                                className="heart-btn"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleLike(item);
                                }}
                              >
                                <Heart size={20} fill={isSongLiked(item.id) ? "#1ed760" : "none"} color={isSongLiked(item.id) ? "#1ed760" : "currentColor"} />
                              </button>
                              <button className="play-button-small" style={{ position: 'static', opacity: 1, transform: 'none', width: '40px', height: '40px', marginLeft: '16px' }}>
                                <Play size={20} fill="black" />
                              </button>
                            </div>
                          </div>
                        )) : (
                          <p>No results found for "{searchQuery}"</p>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="category-grid">
                    {['Hindi Popular', 'International', 'Hip-Hop', 'Top Charts', 'Party Mix', 'Classical'].map((cat, i) => (
                      <div key={i} className="category-card" style={{ backgroundColor: `hsl(${i * 60 + 200}, 70%, 30%)` }}>
                        <span>{cat}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            ) : activeScreen === 'library' ? (
              <motion.div
                key="library"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mobile-library-view"
              >
                <div className="mobile-library-header">
                  <div className="mobile-library-top">
                    <div className="mobile-library-title-row">
                      {currentUser ? (
                        <img src={currentUser.photoURL} alt="" className="mobile-avatar" onClick={() => setProfileDrawerOpen(true)} />
                      ) : (
                        <button className="mobile-avatar-placeholder" onClick={() => setProfileDrawerOpen(true)}>H</button>
                      )}
                      <h1>Your Library</h1>
                    </div>
                    <div className="mobile-library-actions">
                      <SearchIcon size={24} />
                      <Plus size={24} onClick={() => setIsPlaylistPromptOpen(true)} />
                    </div>
                  </div>
                  <div className="mobile-home-filters" style={{ marginTop: '16px' }}>
                    <button className="filter-chip">Playlists</button>
                    <button className="filter-chip">Artists</button>
                  </div>
                </div>

                <div className="mobile-library-sort">
                  <span style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '8px' }}><ArrowLeft size={16} style={{ transform: 'rotate(-90deg)' }} /> Recents</span>
                  <Menu size={16} />
                </div>

                <div className="mobile-library-list">
                  <div className="library-list-item" onClick={() => setActiveScreen('liked')}>
                    <div className="library-liked-icon">
                      <Heart size={24} fill="white" />
                    </div>
                    <div className="library-item-text">
                      <p className="library-item-title">Liked Songs</p>
                      <p className="library-item-subtitle">{likedSongs.length} songs</p>
                    </div>
                  </div>

                  {topSongs.slice(0, 8).map(song => (
                    <div className="library-list-item" key={song.id} onClick={() => selectSong(song)}>
                      <img src={song.cover} alt={song.artist} className="library-artist-icon" />
                      <div className="library-item-text">
                        <p className="library-item-title">{song.artist}</p>
                        <p className="library-item-subtitle">Artist</p>
                      </div>
                    </div>
                  ))}
                  <div className="library-list-item" onClick={() => setIsPlaylistPromptOpen(true)}>
                    <div className="library-add-icon">
                      <Plus size={32} />
                    </div>
                    <div className="library-item-text">
                      <p className="library-item-title">Add artists</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : activeScreen === 'liked' ? (
              <motion.div
                key="liked"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="liked-songs-header">
                  <div className="liked-songs-big-icon">
                    <Heart size={120} fill="white" />
                  </div>
                  <div className="liked-songs-info">
                    <p>Playlist</p>
                    <h1>Liked Songs</h1>
                    <div className="liked-songs-stats">
                      <span>Ashok Sharma</span> • {likedSongs.length} songs
                    </div>
                  </div>
                </div>

                <div className="song-list-container">
                  <div className="song-list-header">
                    <span>#</span>
                    <span>Title</span>
                    <span>Album</span>
                    <span>Action</span>
                  </div>
                  {likedSongs.length > 0 ? (
                    likedSongs.map((song, index) => (
                      <div
                        key={song.id}
                        className={`song-row ${currentSong?.id === song.id ? 'active' : ''}`}
                        onClick={() => selectSong(song)}
                      >
                        <span>{index + 1}</span>
                        <div className="song-main-info">
                          <img src={song.cover} alt="" className="song-row-thumb" />
                          <div className="song-row-details">
                            <span className="song-row-title">{song.title}</span>
                            <span className="song-row-artist">{song.artist || 'Unknown Artist'}</span>
                          </div>
                        </div>
                        <span className="song-row-album">{song.album || 'Unknown Album'}</span>
                        <button
                          className="heart-btn active"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleLike(song);
                          }}
                        >
                          <Heart size={16} fill="#1ed760" color="#1ed760" />
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="loading-spinner">No liked songs yet. Go find some music!</div>
                  )}
                </div>
              </motion.div>
            ) : activeScreen === 'playlist-view' && selectedPlaylist ? (
              <motion.div
                key={`playlist-${selectedPlaylist.id}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="playlist-view-screen"
              >
                <div className="liked-songs-header">
                  <div className="liked-songs-big-icon playlist-cover">
                    <Music size={120} fill="white" />
                  </div>
                  <div className="liked-songs-info">
                    <p>Playlist</p>
                    <h1>{selectedPlaylist.name}</h1>
                    <div className="liked-songs-stats">
                      <span>{currentUser?.displayName || 'User'}</span> • {selectedPlaylist.tracks?.length || 0} songs
                    </div>
                  </div>
                </div>

                <div className="song-list-container">
                  <div className="song-list-header">
                    <span>#</span>
                    <span>Title</span>
                    <span>Album</span>
                    <span>Action</span>
                  </div>
                  {(selectedPlaylist.tracks || []).map((song, index) => (
                    <div
                      key={`${song.id}-${index}`}
                      className={`song-row ${currentSong?.id === song.id ? 'active' : ''}`}
                      onClick={() => selectSong(song)}
                    >
                      <span>{index + 1}</span>
                      <div className="song-main-info">
                        <img src={song.cover} alt="" className="song-row-thumb" />
                        <div className="song-row-details">
                          <span className="song-row-title">{song.title}</span>
                          <span className="song-row-artist">{song.artist || 'Unknown Artist'}</span>
                        </div>
                      </div>
                      <span className="song-row-album">{song.album || 'Unknown Album'}</span>
                      <button
                        className={`heart-btn ${isSongLiked(song.id) ? 'active' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleLike(song);
                        }}
                      >
                        <Heart size={16} fill={isSongLiked(song.id) ? "#1ed760" : "none"} color={isSongLiked(song.id) ? "#1ed760" : "currentColor"} />
                      </button>
                    </div>
                  ))}
                  {(!selectedPlaylist.tracks || selectedPlaylist.tracks.length === 0) && (
                    <div className="loading-spinner">This playlist is empty. Add some tracks from Search!</div>
                  )}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </section>
      </main>

      {/* Modals & Menus */}
      {isPlaylistPromptOpen && (
        <div className="playlist-prompt-overlay" onClick={() => setIsPlaylistPromptOpen(false)}>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="playlist-prompt-content"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Create New Playlist</h3>
            {!currentUser && (
              <p style={{ color: '#f87171', fontSize: '0.85rem', marginBottom: '12px', background: 'rgba(239,68,68,0.1)', padding: '8px 12px', borderRadius: '6px' }}>
                ⚠️ You must be logged in to create playlists.{' '}
                <span style={{ color: '#1ed760', cursor: 'pointer', textDecoration: 'underline' }} onClick={login}>Log in now</span>
              </p>
            )}
            <input
              type="text"
              placeholder="Playlist name"
              value={newPlaylistName}
              onChange={(e) => setNewPlaylistName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCreatePlaylist()}
              autoFocus
            />
            <div className="prompt-actions">
              <button className="btn-cancel" onClick={() => setIsPlaylistPromptOpen(false)}>Cancel</button>
              <button className="btn-create" onClick={handleCreatePlaylist}>Create</button>
            </div>
          </motion.div>
        </div>
      )}

      {/* YouTube Video Overlay */}
      {
        isVideoOverlayOpen && currentSong?.isYouTube && (
          <div className="video-overlay" onClick={() => setIsVideoOverlayOpen(false)}>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="video-content"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="close-video" onClick={() => setIsVideoOverlayOpen(false)}>
                <X size={32} />
              </button>
              <div className="video-wrapper">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${currentSong.id}?autoplay=1`}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="video-info-footer">
                <h3>{currentSong.title}</h3>
                <p>{currentSong.artist}</p>
              </div>
            </motion.div>
          </div>
        )
      }

      {/* Player Bar */}
      <footer className="player-bar" onClick={(e) => {
        // Only open on mobile if clicking the bar itself, not an interactive button
        if (window.innerWidth <= 768 && currentSong && !e.target.closest('button')) {
          setIsMobilePlayerOpen(true);
        }
      }}>
        <div className="now-playing">
          {currentSong && currentSong.cover ? (
            <>
              <img src={currentSong.cover} alt={currentSong.title} className="small-cover" />
              <div className="song-info">
                <span className="current-title">{currentSong.title}</span>
                <span className="current-artist">{currentSong.artist || 'Unknown Artist'}</span>
              </div>
            </>
          ) : (
            <div className="no-song"><Music size={32} /></div>
          )}
          <button
            className={`heart-btn ${isSongLiked(currentSong?.id) ? 'active' : ''}`}
            onClick={() => toggleLike(currentSong)}
          >
            <Heart size={16} fill={isSongLiked(currentSong?.id) ? "#1ed760" : "none"} color={isSongLiked(currentSong?.id) ? "#1ed760" : "currentColor"} />
          </button>
          {currentSong && !currentSong.isYouTube && currentSong.url && (
            <button
              className="download-btn"
              onClick={() => {
                const a = document.createElement('a');
                a.href = currentSong.url;
                a.download = `${currentSong.title} - ${currentSong.artist || 'Unknown'}.mp3`;
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
              }}
              title="Download Song"
            >
              <Download size={16} />
            </button>
          )}
        </div>

        <div className="player-controls">
          <div className="control-buttons">
            <button className="secondary-control"><Shuffle size={16} /></button>
            <button className="secondary-control" onClick={playPrev}><SkipBack size={20} fill="white" /></button>
            <button
              className="play-pause-btn"
              onClick={() => {
                if (!currentUser) {
                  alert('Please sign in to control playback.');
                  login();
                  return;
                }
                setIsPlaying(!isPlaying);
              }}
              disabled={!currentUser || !currentSong || currentSong.isYouTube}
            >
              {isPlaying ? <Pause size={24} fill="black" /> : <Play size={24} fill="black" />}
            </button>
            <button className="secondary-control" onClick={playNext}><SkipForward size={20} fill="white" /></button>
            <button className="secondary-control"><Repeat size={16} /></button>
          </div>
          <div className="progress-bar-container">
            <span className="time-text">{formatTime(currentTime)}</span>
            <input
              type="range"
              className="progress-slider"
              min="0"
              max="100"
              value={duration ? (currentTime / duration) * 100 : 0}
              onChange={handleProgressChange}
            />
            <span className="time-text">{formatTime(duration)}</span>
          </div>
        </div>

        <div className="volume-controls">
          <button><ListMusic size={18} /></button>
          <button><MonitorSpeaker size={18} /></button>
          <div className="volume-section">
            <button onClick={() => setIsMuted(!isMuted)}>
              {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <input
              type="range"
              className="volume-slider"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
            />
          </div>
          <button><MoreHorizontal size={18} /></button>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav className="bottom-nav">
        <button
          className={`bottom-nav-item ${activeScreen === 'home' ? 'active' : ''}`}
          onClick={() => { setActiveScreen('home'); setSidebarOpen(false); }}
        >
          <HomeIcon size={24} />
          <span>Home</span>
        </button>
        <button
          className={`bottom-nav-item ${activeScreen === 'search' ? 'active' : ''}`}
          onClick={() => { setActiveScreen('search'); setSidebarOpen(false); }}
        >
          <SearchIcon size={24} />
          <span>Search</span>
        </button>
        <button
          className={`bottom-nav-item ${activeScreen === 'library' || activeScreen === 'liked' || activeScreen === 'playlist' ? 'active' : ''}`}
          onClick={() => { setActiveScreen('library'); setSidebarOpen(false); }}
        >
          <Library size={24} />
          <span>Your Library</span>
        </button>
        <button
          className={`bottom-nav-item ${activeScreen === 'download' ? 'active' : ''}`}
          onClick={() => currentSong ? downloadSong(currentSong) : alert('Play a song first to download it!')}
        >
          <Download size={24} />
          <span>Download</span>
        </button>
        <button
          className={`bottom-nav-item ${activeScreen === 'create' ? 'active' : ''}`}
          onClick={() => { setIsPlaylistPromptOpen(true); }}
        >
          <Plus size={24} />
          <span>Create</span>
        </button>
      </nav>

      {/* Full Screen Mobile Player */}
      <AnimatePresence>
        {isMobilePlayerOpen && currentSong && (
          <motion.div
            className="mobile-full-player"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <div className="mobile-player-header">
              <button onClick={() => setIsMobilePlayerOpen(false)}>
                <ChevronDown size={28} />
              </button>
              <span className="now-playing-text">Now Playing</span>
              <button><MoreHorizontal size={24} /></button>
            </div>

            <div className="mobile-player-artwork">
              <img src={currentSong.cover} alt={currentSong.title} />
            </div>

            <div className="mobile-player-info">
              <div className="mobile-player-text">
                <h2>{currentSong.title}</h2>
                <p>{currentSong.artist}</p>
              </div>
              <button
                className="heart-btn"
                onClick={() => toggleLike(currentSong)}
              >
                <Heart size={28} fill={isSongLiked(currentSong.id) ? "#1ed760" : "none"} color={isSongLiked(currentSong.id) ? "#1ed760" : "currentColor"} />
              </button>
            </div>

            <div className="mobile-player-progress">
              <input
                type="range"
                className="progress-slider"
                min="0"
                max="100"
                value={duration ? (currentTime / duration) * 100 : 0}
                onChange={handleProgressChange}
              />
              <div className="mobile-time-text">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            <div className="mobile-player-controls">
              <button className="secondary-control" onClick={() => setAutoplayEnabled(!autoplayEnabled)}>
                <Shuffle size={24} color={autoplayEnabled ? '#1db954' : 'currentColor'} />
              </button>
              <button className="secondary-control" onClick={playPrev}><SkipBack size={36} fill="white" /></button>
              <button
                className="mobile-play-pause"
                onClick={() => setIsPlaying(!isPlaying)}
                disabled={!currentUser || !currentSong || currentSong.isYouTube}
              >
                {isPlaying ? <Pause size={32} fill="black" /> : <Play size={32} fill="black" />}
              </button>
              <button className="secondary-control" onClick={playNext}><SkipForward size={36} fill="white" /></button>
              <button className="secondary-control"><Repeat size={24} /></button>
            </div>

            <div className="mobile-player-bottom">
              <MonitorSpeaker size={20} />
              <div className="mobile-player-bottom-right">
                <button
                  onClick={() => downloadSong(currentSong)}
                  style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', marginRight: '16px', display: 'flex', alignItems: 'center' }}
                  title="Download song"
                >
                  <Download size={20} />
                </button>
                <ListMusic size={20} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Drawer */}
      <AnimatePresence>
        {profileDrawerOpen && (
          <motion.div
            className="profile-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setProfileDrawerOpen(false)}
          >
            <motion.div
              className="profile-drawer-content"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="profile-drawer-header">
                {currentUser ? (
                  <img src={currentUser.photoURL} alt="" className="drawer-avatar" />
                ) : (
                  <div className="drawer-avatar-placeholder">H</div>
                )}
                <div className="drawer-user-info">
                  <h2>{currentUser ? currentUser.displayName : 'Harshitsh'}</h2>
                  <p>View profile</p>
                </div>
              </div>

              <div className="profile-drawer-links">
                <button className="drawer-link-btn" onClick={() => { if (!currentUser) login(); }}>
                  <Plus size={24} />
                  <span>Add account</span>
                </button>
                <button className="drawer-link-btn">
                  <span style={{ fontSize: '24px', width: '24px', textAlign: 'center' }}>⚡</span>
                  <span>What's new</span>
                </button>
                <button className="drawer-link-btn">
                  <span style={{ fontSize: '24px', width: '24px', textAlign: 'center' }}>🕒</span>
                  <span>Recents</span>
                </button>
                <button className="drawer-link-btn">
                  <MonitorSpeaker size={24} />
                  <span>Your Updates <span className="drawer-badge">New</span></span>
                </button>
                <button className="drawer-link-btn">
                  <span style={{ fontSize: '24px', width: '24px', textAlign: 'center' }}>⚙️</span>
                  <span>Settings and privacy</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
