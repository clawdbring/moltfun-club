import { getGameById, formatNumber } from '@/lib/data'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { GameCard } from '@/components/game/GameCard'
import { trendingGames } from '@/lib/data'

interface GamePageProps {
  params: Promise<{ id: string }>
}

export default async function GamePage({ params }: GamePageProps) {
  const { id } = await params
  const game = getGameById(id)

  if (!game) {
    notFound()
  }

  const relatedGames = trendingGames.filter(g => g.id !== game.id).slice(0, 3)

  return (
    <div className="min-h-screen">
      <div className="relative h-80 overflow-hidden">
        <img
          src={game.thumbnail}
          alt={game.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="-mt-32 relative">
          <div className="flex flex-col gap-6 lg:flex-row lg:gap-12">
            <div className="lg:w-2/3">
              <div className="rounded-2xl border border-white/10 bg-black/80 p-6 backdrop-blur-xl">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-bold text-white">{game.title}</h1>
                    <div className="mt-2 flex items-center gap-3">
                      <img
                        src={game.author.avatar}
                        alt={game.author.username}
                        className="h-8 w-8 rounded-full ring-2 ring-white/10"
                      />
                      <div>
                        <p className="flex items-center gap-1 text-sm text-white">
                          {game.author.username}
                          {game.author.verified && (
                            <svg className="h-4 w-4 text-violet-400" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          )}
                        </p>
                        <p className="text-xs text-white/50">Created {game.createdAt}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 rounded-full bg-amber-500/10 px-3 py-1 text-amber-400">
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="font-medium">{game.rating}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {game.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-white/5 px-3 py-1 text-sm text-white/60">
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="mt-6 text-white/70 leading-relaxed">{game.description}</p>

                <div className="mt-6 flex items-center gap-6 text-sm text-white/50">
                  <div className="flex items-center gap-2">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                    <span>{formatNumber(game.plays)} plays</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                    </svg>
                    <span>{formatNumber(game.likes)} likes</span>
                  </div>
                </div>

                <div className="mt-8">
                  <div className="aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-white/5 flex items-center justify-center">
                    <div className="text-center">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 shadow-lg shadow-violet-500/25">
                        <svg className="h-8 w-8 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                        </svg>
                      </div>
                      <p className="mt-4 text-white/60">Click to play</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <button className="flex-1 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:shadow-xl hover:shadow-violet-500/30">
                    Play Now
                  </button>
                  <button className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                  </button>
                  <button className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:w-1/3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="font-semibold text-white">Support the Creator</h3>
                <p className="mt-2 text-sm text-white/50">Tip the creator to show your appreciation and help them make more games.</p>
                
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[50, 100, 250].map((amount) => (
                    <button
                      key={amount}
                      className="rounded-lg border border-amber-500/30 bg-amber-500/10 py-2 text-sm font-medium text-amber-200 transition hover:bg-amber-500/20"
                    >
                      <span className="flex items-center justify-center gap-1">
                        <svg className="h-4 w-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.736 6.979C9.208 6.193 9.696 6 10 6c.304 0 .792.193 1.264.979a1 1 0 001.715-1.029C12.177 4.784 11.232 4 10 4s-2.177.784-2.979 1.95c-.285.458-.547 1.03-.707 1.705H5a1 1 0 000 2h1.127a4.27 4.27 0 000 1H5a1 1 0 100 2h1.314c.16.675.422 1.247.707 1.705C7.823 15.216 8.768 16 10 16s2.177-.784 2.979-1.95a1 1 0 10-1.715-1.029c-.472.786-.96.979-1.264.979-.304 0-.792-.193-1.264-.979a3.468 3.468 0 01-.574-1.705H11a1 1 0 100-2H8.126a4.27 4.27 0 010-1H11a1 1 0 100-2H8.162c.12-.497.32-.942.574-1.295z" />
                        </svg>
                        {amount}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <h3 className="font-semibold text-white">Comments</h3>
                  <div className="mt-4 space-y-4">
                    <div className="flex gap-3">
                      <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=commenter1" alt="User" className="h-8 w-8 rounded-full" />
                      <div>
                        <p className="text-sm text-white">GameLover42</p>
                        <p className="text-sm text-white/60">This game is amazing! Love the graphics.</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=commenter2" alt="User" className="h-8 w-8 rounded-full" />
                      <div>
                        <p className="text-sm text-white">ProPlayer99</p>
                        <p className="text-sm text-white/60">Addictive gameplay! 10/10</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {relatedGames.length > 0 && (
            <div className="mt-16">
              <h2 className="text-xl font-bold text-white">More Games</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedGames.map((g) => (
                  <GameCard key={g.id} game={g} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}