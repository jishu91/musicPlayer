import React from "react";

const Playlist = ({ songs }) => {
  return (
    <div className="w-1/2 bg-gray-100  rounded-lg shadow">
      {/* Header */}
      <h1 className="text-xl font-semibold mb-4 text-gray-800">Playlist</h1>

      {/* Playlist Card */}
      <div className="bg-white rounded-md p-4 shadow-sm">
        <p className="text-gray-700 font-medium">My Playlist</p>
        <p className="text-sm text-gray-500 mt-1">{songs.length} songs</p>
      </div>
    </div>
  );
};

export default Playlist;
