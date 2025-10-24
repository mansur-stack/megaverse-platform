'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="w-full py-4 px-6 bg-transparent">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center ring-1 ring-white/20">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" fill="white" fillOpacity="0.9"/>
            </svg>
          </div>
          <span className="font-bold text-lg">Megaverse</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="neon-hover">Home</Link>
          <Link href="/courses" className="neon-hover">Courses</Link>
          <Link href="/career" className="neon-hover">Career</Link>
          <Link href="/market" className="neon-hover">Market</Link>
          <Link href="/ai" className="neon-hover">AI</Link>
          <button className="ml-4 px-4 py-2 rounded-full bg-white/10 ring-1 ring-white/10 hover:bg-white/20">Sign in</button>
        </nav>

        <div className="md:hidden">
          <button onClick={() => setOpen(!open)} className="p-2 rounded-md bg-white/5">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 6H20M4 12H20M4 18H11" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden mt-3 px-6 pb-4">
          <div className="flex flex-col gap-3">
            <Link href="/">Home</Link>
            <Link href="/courses">Courses</Link>
            <Link href="/career">Career</Link>
            <Link href="/market">Market</Link>
            <Link href="/ai">AI</Link>
          </div>
        </div>
      )}
    </header>
  )
}
