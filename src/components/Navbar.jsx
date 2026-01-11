import React from 'react'
import { Link } from "react-router-dom";


const Navbar = () => {
  return (
    <div className="max-w-6xl mx-auto mb-3 mt-2">
      <div className="flex items-center justify-between bg-neutral-800 rounded-xl px-6 py-4 shadow">
        {/* Left */}
        <h1 className="text-lg font-semibold text-green-400 flex items-center gap-2">
          🎵 Music Player
        </h1>

        {/* Right */}
        <div className="flex gap-6 text-sm text-gray-300">
          <span className="cursor-pointer hover:text-white transition">
            <Link to="/">All songs</Link>
          </span>
          <span className="cursor-pointer hover:text-white transition">
            <Link to="/playlist">Playlist</Link>
          </span>
        </div>
      </div>
    </div>
  );
}

export default Navbar