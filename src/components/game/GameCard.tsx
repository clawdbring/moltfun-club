import Link from 'next/link'
import type { Game } from '@/types'
import { formatNumber } from '@/lib/data'

interface GameCardProps {
  game: Game
  size?: 'sm' | 'md' | 'lg'
}

export function GameCard({ game, size = 'md' }: GameCardProps) {
  const heightClasses = {
    sm: 'h-40',
    md: 'h-48',
    lg: 'h-56',
  }

  return (
    <Link href={`/game/${game.id}`} className="group block">
      <div className="overflow-hidden rounded-xl border border-white/10 bg-white/5 transition-all duration-300 hover:border-violet-500/30 hover:bg-white/10 hover:shadow-2xl hover:shadow-violet-500/10">
        <div className={`relative ${heightClasses[size]} overflow-hidden`}>
          <img
            src={game.thumbnail}
            alt={game.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          {game.isFeatured && (
            <div className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-2 py-0.5 text-xs font-semibold text-white">
              Featured
            </div>
          )}
        </div>
        
        <div className="p-4">
          <h3 className="line-clamp-1 text-lg font-semibold text-white transition group-hover:text-violet-300">
            {game.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm text-white/60">
            {game.description}
          </p>
          
          <div className="mt-3 flex items-center gap-3">
            <img
              src={game.author.avatar}
              alt={game.author.username}
              className="h-5 w-5 rounded-full ring-2 ring-white/10"
            />
            <span className="text-sm text-white/70">
              {game.author.username}
              {game.author.verified && (
                <svg className="ml-1 inline h-3.5 w-3.5 text-violet-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              )}
            </span>
          </div>
          
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-3 text-xs text-white/50">
              <span className="flex items-center gap-1">
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                </svg>
                {formatNumber(game.plays)}
              </span>
              <span className="flex items-center gap-1">
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                </svg>
                {formatNumber(game.likes)}
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs font-medium text-amber-400">
              <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {game.rating}
            </div>
          </div>
          
          <div className="mt-3 flex flex-wrap gap-1.5">
            {game.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="rounded-full bg-white/5 px-2 py-0.5 text-xs text-white/50 transition group-hover:bg-violet-500/20 group-hover:text-violet-300">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}