import React from "react";
import Navbar from "./components/Navbar";
import Player from "./components/Player";
import Allsongs from "./components/Allsongs";
import { useMusic } from "./components/useMusic";
import { Routes, Route, Outlet } from "react-router-dom";
import Playlist from "./components/Playlist";


function MusicLayout({
  songs,
  isPlaying,
  currentSongIndex,
  onSongClick,
  currentSong,
  audioRef,
  togglePlay,
  playNext,
  playPrev,
  handleTimeUpdate,
  handleLoadedMetadata,
  formatTime,
  handleSeek,
  currentTime,
  duration,
}) {
  return (
    <div className="flex justify-between  mx-48">
      <audio
        ref={audioRef}
        // src={src}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
      />
      <Player
        songs={songs}
        isPlaying={isPlaying}
        currentSongIndex={currentSongIndex}
        onSongClick={onSongClick}
        currentSong={currentSong}
        audioRef={audioRef}
        togglePlay={togglePlay}
        playNext={playNext}
        playPrev={playPrev}
        handleTimeUpdate={handleTimeUpdate}
        handleLoadedMetadata={handleLoadedMetadata}
        formatTime={formatTime}
        handleSeek={handleSeek}
        currentTime={currentTime}
        duration={duration}
      />
      <Outlet />
    </div>
  );
}



const App = () => {
  const {
    songs,
    handleSongClick,
    isPlaying,
    currentSongIndex,
    currentSong,
    audioRef,
    togglePlay,
    playNext,
    playPrev,
    handleTimeUpdate,
    handleLoadedMetadata,
    formatTime,
    handleSeek,
    currentTime,
    duration,
  } = useMusic();

  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <MusicLayout
              songs={songs}
              isPlaying={isPlaying}
              currentSongIndex={currentSongIndex}
              onSongClick={handleSongClick}
              currentSong={currentSong}
              audioRef={audioRef}
              togglePlay={togglePlay}
              playNext={playNext}
              playPrev={playPrev}
              handleTimeUpdate={handleTimeUpdate}
              handleLoadedMetadata={handleLoadedMetadata}
              formatTime={formatTime}
              handleSeek={handleSeek}
              currentTime={currentTime}
              duration={duration}
            />
          }
        >
          <Route
            index
            element={
              <Allsongs
                songs={songs}
                onSongClick={handleSongClick}
                isPlaying={isPlaying}
                currentSongIndex={currentSongIndex}
              />
            }
          />
          <Route path="playlist" element={<Playlist songs={songs} />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
