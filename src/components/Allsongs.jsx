import React from "react";

const Allsongs = ({ songs, onSongClick, currentSongIndex }) => {
  return (
    <div className="w-1/2 bg-gray-100  rounded-lg h-150 overflow-y-auto scrollbar-hide">
      {/* Fixed Header */}
      <h1 className="text-xl font-semibold mb-4 sticky top-0 bg-gray-100 z-10 h-10 ">
        All Songs
      </h1>

      {/* Song List */}
      {songs.map((song, index) => (
        <div
          key={index}
          onClick={() => onSongClick(song, index)}
          className={`p-3 mb-2 rounded cursor-pointer transition
            ${
              currentSongIndex === index
                ? "bg-blue-500 text-white"
                : "bg-white hover:bg-gray-200"
            }`}
        >
          <p className="font-medium">{song.title}</p>
          <p className="text-sm opacity-80">{song.author}</p>
        </div>
      ))}
    </div>
  );
};

export default Allsongs;
