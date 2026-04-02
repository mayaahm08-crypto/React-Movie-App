import React from 'react'

export default function Movie() {
  return (
    <div classname="relative group bg-[#1c1c1c] rounded overflow-hidden shadow hover:shadow-lg transition">
  <img src="https://cdn.myanimelist.net/images/anime/3/40451.jpg" alt="Bleach" classname="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300" />
  <div classname="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
    <button classname="bg-green-600 px-4 py-2 rounded text-sm hover:bg-green-700">Watch Now</button>
  </div>
  <div classname="p-2">
    <h3 classname="text-sm font-semibold truncate">Bleach</h3>
    <p classname="text-xs text-gray-400">366 eps • Action, Soul Reaper</p>
  </div>
  <span classname="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-1 rounded">Ep 366</span>
</div>


  )
}
