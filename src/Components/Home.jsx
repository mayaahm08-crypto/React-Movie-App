import React, { useState } from 'react'
import axios from 'axios';
import { useEffect } from 'react';


export default function Home() {
   
   const [movies, setMovies] = useState([])



   async function getMovies(params) {
      let result =  await axios.get("https://api.themoviedb.org/3/movie/550?api_key=<<api_key>>")
      setMovies(result.data.description)
    }

   useEffect(() =>
    
    { getMovies ()}, [])




    return  <>
              <section className="px-6 py-12 max-w-7xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 border-l-4 border-green-500 pl-3">Trending Anime</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {/* Anime Card */}
              <div className="relative group bg-[#1c1c1c] rounded overflow-hidden shadow hover:shadow-lg transition">
                <img src="https://cdn.myanimelist.net/images/anime/10/47347.jpg" alt="Attack on Titan" className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                  <button className="bg-green-600 px-4 py-2 rounded text-sm hover:bg-green-700">Watch Now</button>
                </div>
              
              {/* Repeat with different data */}
            </section>

        </>
    
}
