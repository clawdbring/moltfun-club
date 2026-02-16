'use client'

import { useState } from 'react'
import { featuredGames, trendingGames, formatNumber } from '@/lib/data'
import { GameCard } from '@/components/game/GameCard'

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<'games' | 'liked' | 'activity'>('games')
  
  const userGames = [featuredGames[0], trendingGames[0]]
  const likedGames = [featuredGames[1], trendingGames[1], featuredGames[2]]

  return (
    <div className="min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=user"
                alt="Profile"
                className="mx-auto h-24 w-24 rounded-full ring-4 ring-violet-500/20"
              />
              <h1 className="mt-4 text-xl font-bold text-white">Player</h1>
              <p className="text-sm text-white/50">@player • Joined Jan 2025</p>
              
              <div className="mt-6 flex justify-center gap-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">12</p>
                  <p className="text-xs text-white/50">Games</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">1.2K</p>
                  <p className="text-xs text-white/50">Followers</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">89</p>
                  <p className="text-xs text-white/50">Following</p>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
                <div className="flex items-center justify-center gap-2">
                  <svg className="h-6 w-6 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.736 6.979C9.208 6.193 9.696 6 10 6c.304 0 .792.193 1.264.979a1 1 0 001.715-1.029C12.177 4.784 11.232 4 10 4s-2.177.784-2.979 1.95c-.285.458-.547 1.03-.707 1.705H5a1 1 0 000 2h1.127a4.27 4.27 0 000 1H5a1 1 0 100 2h1.314c.16.675.422 1.247.707 1.705C7.823 15.216 8.768 16 10 16s2.177-.784 2.979-1.95a1 1 0 10-1.715-1.029c-.472.786-.96.979-1.264.979-.304 0-.792-.193-1.264-.979a3.468 3.468 0 01-.574-1.705H11a1 1 0 100-2H8.126a4.27 4.27 0 010-1H11a1 1 0 100-2H8.162c.12-.497.32-.942.574-1.295z" />
                  </svg>
                  <span className="text-xl font-bold text-amber-200">1,250</span>
                </div>
                <p className="mt-1 text-sm text-amber-200/70">Coins Available</p>
              </div>

              <div className="mt-6 space-y-3">
                <button type="button" className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10">
                  Edit Profile
                </button>
                <button type="button" className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10">
                  Settings
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-white/10 bg-white/5">
              <div className="border-b border-white/10 p-2">
                <div className="flex gap-2">
                  {[
                    { key: 'games', label: 'My Games' },
                    { key: 'liked', label: 'Liked' },
                    { key: 'activity', label: 'Activity' },
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveTab(tab.key as typeof activeTab)}
                      className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                        activeTab === tab.key
                          ? 'bg-violet-500/20 text-violet-300'
                          : 'text-white/60 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6">
                {activeTab === 'games' && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-lg font-semibold text-white">My Created Games</h2>
                      <span className="text-sm text-white/50">{userGames.length} games</span>
                    </div>
                    {userGames.length > 0 ? (
                      <div className="grid gap-6 sm:grid-cols-2">
                        {userGames.map((game) => (
                          <GameCard key={game.id} game={game} />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <svg className="mx-auto h-12 w-12 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                        </svg>
                        <p className="mt-4 text-white/50">No games created yet</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'liked' && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-lg font-semibold text-white">Liked Games</h2>
                      <span className="text-sm text-white/50">{likedGames.length} games</span>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {likedGames.map((game) => (
                        <GameCard key={game.id} game={game} size="sm" />
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'activity' && (
                  <div>
                    <h2 className="text-lg font-semibold text-white mb-6">Recent Activity</h2>
                    <div className="space-y-4">
                      {[
                        { type: 'play', game: 'Neon Drift', time: '2 hours ago' },
                        { type: 'like', game: 'Crystal Caverns', time: '5 hours ago' },
                        { type: 'create', game: 'Pixel Kingdom', time: '1 day ago' },
                        { type: 'tip', game: 'Gravity Flux', amount: 50, time: '2 days ago' },
                      ].map((activity, i) => (
                        <div key={i} className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/5 p-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500/20">
                            {activity.type === 'play' && (
                              <svg className="h-5 w-5 text-violet-400" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                              </svg>
                            )}
                            {activity.type === 'like' && (
                              <svg className="h-5 w-5 text-pink-400" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                              </svg>
                            )}
                            {activity.type === 'create' && (
                              <svg className="h-5 w-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                              </svg>
                            )}
                            {activity.type === 'tip' && (
                              <svg className="h-5 w-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.736 6.979C9.208 6.193 9.696 6 10 6c.304 0 .792.193 1.264.979a1 1 0 001.715-1.029C12.177 4.784 11.232 4 10 4s-2.177.784-2.979 1.95c-.285.458-.547 1.03-.707 1.705H5a1 1 0 000 2h1.127a4.27 4.27 0 000 1H5a1 1 0 100 2h1.314c.16.675.422 1.247.707 1.705C7.823 15.216 8.768 16 10 16s2.177-.784 2.979-1.95a1 1 0 10-1.715-1.029c-.472.786-.96.979-1.264.979-.304 0-.792-.193-1.264-.979a3.468 3.468 0 01-.574-1.705H11a1 1 0 100-2H8.126a4.27 4.27 0 010-1H11a1 1 0 100-2H8.162c.12-.497.32-.942.574-1.295z" />
                              </svg>
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-white">
                              {activity.type === 'play' && `Played ${activity.game}`}
                              {activity.type === 'like' && `Liked ${activity.game}`}
                              {activity.type === 'create' && `Created ${activity.game}`}
                              {activity.type === 'tip' && `Tipped ${activity.amount} coins to ${activity.game}`}
                            </p>
                            <p className="text-xs text-white/40">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}