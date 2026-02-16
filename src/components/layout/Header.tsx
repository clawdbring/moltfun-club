'use client'

import { useState } from 'react'
import Link from 'next/link'

export function Header() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500">
              <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-white">moltfun</span>
          </Link>
          
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="/" className="text-sm text-white/60 transition hover:text-white">
              Discover
            </Link>
            <Link href="/create" className="text-sm text-white/60 transition hover:text-white">
              Create
            </Link>
            <Link href="/" className="text-sm text-white/60 transition hover:text-white">
              Community
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block">
            <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search games..."
              className="w-64 rounded-full border border-white/10 bg-white/5 px-4 py-2 pl-10 text-sm text-white placeholder:text-white/40 focus:border-violet-500/50 focus:outline-none focus:ring-1 focus:ring-violet-500/50"
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1">
              <svg className="h-4 w-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.736 6.979C9.208 6.193 9.696 6 10 6c.304 0 .792.193 1.264.979a1 1 0 001.715-1.029C12.177 4.784 11.232 4 10 4s-2.177.784-2.979 1.95c-.285.458-.547 1.03-.707 1.705H5a1 1 0 000 2h1.127a4.27 4.27 0 000 1H5a1 1 0 100 2h1.314c.16.675.422 1.247.707 1.705C7.823 15.216 8.768 16 10 16s2.177-.784 2.979-1.95a1 1 0 10-1.715-1.029c-.472.786-.96.979-1.264.979-.304 0-.792-.193-1.264-.979a3.468 3.468 0 01-.574-1.705H11a1 1 0 100-2H8.126a4.27 4.27 0 010-1H11a1 1 0 100-2H8.162c.12-.497.32-.942.574-1.295z" />
              </svg>
              <span className="text-sm font-medium text-amber-200">1,250</span>
            </div>

            <Link href="/profile" className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 transition hover:bg-white/10">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=user"
                alt="Profile"
                className="h-6 w-6 rounded-full"
              />
              <span className="hidden text-sm font-medium text-white sm:inline">Player</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}