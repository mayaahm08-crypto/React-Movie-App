import React from 'react'
import  {Link} from 'react-router-dom';

export default function Header() {
  return (
  <header className="bg-[#1c1c1c] shadow-md">
    <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
  <div className="flex items-center gap-3">
    <button className="menu-btn md:hidden text-white text-2xl">☰</button>
    <h1 className="text-xl font-bold text-green-500">Ornime</h1>
  </div>
  <nav className="hidden md:flex space-x-6 text-sm">
    
    <link to="./spidderman" className="hover:text-green-400">Spidderman</link>
    <link to="./crime" className="hover:text-green-400">Crime</link>
    <link to="./action" className="hover:text-green-400">Action</link>
    <link to="#" className="hover:text-green-400">Login</link>
  </nav>
</div>
</header>
  )
  
}
