'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function CreatePage() {
  const [prompt, setPrompt] = useState('')
  const [title, setTitle] = useState('')
  const [tags, setTags] = useState('')
  const [visibility, setVisibility] = useState<'public' | 'private' | 'unlisted'>('public')
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = () => {
    if (!prompt.trim()) return
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
      alert('Game generation would happen here! This is a demo.')
    }, 2000)
  }

  const promptSuggestions = [
    { label: 'Arcade', prompt: 'Create a classic space shooter where you defend Earth from alien invaders. Include power-ups, multiple enemy types, and a boss fight every 5 levels.' },
    { label: 'Puzzle', prompt: 'Design a block-matching puzzle game with cascading combos. Include 100 handcrafted levels with increasing difficulty and special power blocks.' },
    { label: 'Adventure', prompt: 'Build an exploration game where players discover ancient ruins. Include procedurally generated dungeons, treasure hunting, and mysterious artifacts to collect.' },
    { label: 'Strategy', prompt: 'Create a tower defense game with unique towers that can be upgraded. Include multiple maps, enemy waves with bosses, and special abilities.' },
  ]

  return (
    <div className="min-h-screen py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white">Create Your Game</h1>
          <p className="mt-4 text-lg text-white/60">
            Describe the game you want to create and let AI bring it to life.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-white">Game Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter a catchy title..."
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-violet-500/50 focus:outline-none focus:ring-1 focus:ring-violet-500/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white">Describe Your Game</label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe the gameplay, mechanics, visuals, and any special features you want..."
                    rows={6}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-violet-500/50 focus:outline-none focus:ring-1 focus:ring-violet-500/50 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white">Tags (comma separated)</label>
                  <input
                    type="text"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="arcade, action, multiplayer..."
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-violet-500/50 focus:outline-none focus:ring-1 focus:ring-violet-500/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white">Visibility</label>
                  <div className="mt-2 flex gap-4">
                    {(['public', 'unlisted', 'private'] as const).map((v) => (
                      <label key={v} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="visibility"
                          value={v}
                          checked={visibility === v}
                          onChange={() => setVisibility(v)}
                          className="h-4 w-4 rounded border-white/20 bg-white/5 text-violet-500 focus:ring-violet-500"
                        />
                        <span className="text-sm text-white/70 capitalize">{v}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={handleGenerate}
                    disabled={!prompt.trim() || isGenerating}
                    className="flex-1 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:shadow-xl hover:shadow-violet-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Generating...
                      </span>
                    ) : (
                      'Generate Game'
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold text-white">Prompt Ideas</h3>
              <p className="mt-1 text-sm text-white/50">Click to use as a starting point</p>
              
              <div className="mt-4 space-y-3">
                {promptSuggestions.map((suggestion) => (
                  <button
                    key={suggestion.label}
                    onClick={() => setPrompt(suggestion.prompt)}
                    className="w-full rounded-lg border border-white/10 bg-white/5 p-3 text-left transition hover:bg-white/10"
                  >
                    <span className="block text-sm font-medium text-white">{suggestion.label}</span>
                    <span className="block mt-1 text-xs text-white/50 line-clamp-2">{suggestion.prompt}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-violet-500/30 bg-violet-500/10 p-6">
              <h3 className="font-semibold text-violet-200">Pro Tips</h3>
              <ul className="mt-3 space-y-2 text-sm text-violet-200/70">
                <li className="flex items-start gap-2">
                  <svg className="h-5 w-5 text-violet-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Be specific about game mechanics
                </li>
                <li className="flex items-start gap-2">
                  <svg className="h-5 w-5 text-violet-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Describe the visual style you want
                </li>
                <li className="flex items-start gap-2">
                  <svg className="h-5 w-5 text-violet-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Include difficulty progression ideas
                </li>
                <li className="flex items-start gap-2">
                  <svg className="h-5 w-5 text-violet-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Mention any special features
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}