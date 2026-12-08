"use client"
import Link from "next/link";
import { useState } from "react";


export default function Navbar() {

  const [isOpen, setIsOpen] = useState(false);

  return ( <nav className="sticky top-0 z-50 bg-black/770 backdrop-blur-md border-b border-white/10">
    
    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">

    {/* LOGO */}
    <Link href="/" className="text-3xl font-extrabold border-blue-500 border-dotted border-2 p-1 hover:scale-125 duration-1000">
          <span className="text-green-700 bg-red-400">A</span>
          <span className="text-green-500 bg-yellow-400">J</span>
          <span className="text-green-700 bg-white">A</span>
          <span className="text-green-500 bg-pink-400">H</span>
          <span className="text-green-700 bg-blue-400">Z</span>
    </Link>

    {/* <button onClick={()=>setIsOpen(!isOpen)}
      className="felx items-center p-1 text-6xl text-gray-400 md:hidden">
      ☰
      </button>


      {isOpen && (
        <div className="absolute top-full right-0 gap-8 flex flex-col text-center w-screen h-screen bg-black/50 text-white rounded-md  justify-center items-center text-2xl">
      <Link  onClick={()=>setIsOpen(false)} className="hover:text-green-400 hover:scale-125 duration-300 hover:px-4 hover:font-extrabold" to="/">Home</Link>
      <Link  onClick={()=>setIsOpen(false)} className="hover:text-green-400 hover:scale-125 duration-300 hover:px-4 hover:font-extrabold" to="/about">About</Link>
      <Link  onClick={()=>setIsOpen(false)} className="hover:text-green-400 hover:scale-125 duration-300 hover:px-4 hover:font-extrabold $" to="/contact">Contact</Link>
      <Link  onClick={()=>setIsOpen(false)} className="hover:text-green-400 hover:scale-125 duration-300 hover:px-4 hover:font-extrabold" to="/projects">Projects</Link>
      
    </div>
      )} */}

{/* 
       <div className=" gap-5 flex  text-green-800 hidden md:block">
      <Link className="hover:text-green-400 hover:scale-125 duration-300 hover:px-4 hover:font-extrabold" to="/">Home</Link>
      <Link className="hover:text-green-400 hover:scale-125 duration-300 hover:px-4 hover:font-extrabold" to="/about">About</Link>
      <Link className="hover:text-green-400 hover:scale-125 duration-300 hover:px-4 hover:font-extrabold $" to="/contact">Contact</Link>
      <Link className="hover:text-green-400 hover:scale-125 duration-300 hover:px-4 hover:font-extrabold" to="/projects">Projects</Link>
      </div> */}



    

    {/* <Link to="Contact" className="rounded-full bg-gradient-to-r from-green-300 to-[#d0b572] px-6 py-3 text-sm font-semibold transition hover:bg-purple-600 hover:scale-110 duration-300 hidden md:block">Let's Talk</Link> */}
    </div>
  </nav>
  );
};


