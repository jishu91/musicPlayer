import React from "react";

const Player = ({
  currentSong,
  togglePlay,
  isPlaying,
  playNext,
  playPrev,
  
  handleSeek,
  currentTime,
  duration,

  formatTime,
}) => {
  return (
    <div className="w-1/3 p-4 bg-white  rounded-lg shadow flex flex-col gap-4 h-50">
      {/* Song Info */}
      <div className="text-center">
        <h1 className="text-base font-semibold text-gray-900 truncate">
          {currentSong.title}
        </h1>
        <p className="text-sm text-gray-500 truncate">{currentSong.author}</p>
      </div>

      {/* Progress Bar */}
      <div className="w-full" onClick={handleSeek}>
        <div className="flex justify-between text-xs text-gray-400 mb-1">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
        <div className="h-1 bg-gray-200 rounded-full cursor-pointer">
          <div
            className="h-1 bg-blue-500 rounded-full"
            style={{ width: `${(currentTime / duration) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6">
        <button
          onClick={playPrev}
          className="text-gray-500 hover:text-gray-800 text-xl"
        >
          ⏮
        </button>

        <button
          onClick={togglePlay}
          className="w-10 h-10 flex items-center justify-center bg-blue-500 text-white rounded-full hover:bg-blue-600"
        >
          {isPlaying ? "⏸" : "▶"}
        </button>

        <button
          onClick={playNext}
          className="text-gray-500 hover:text-gray-800 text-xl"
        >
          ⏭
        </button>
      </div>
    </div>
  );
};

export default Player;
