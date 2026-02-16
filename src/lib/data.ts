import type { Author, Game } from '@/types'

const authors: Author[] = [
  { id: '1', username: 'pixelmaster', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=pixel', verified: true },
  { id: '2', username: 'gamecraft', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=game', verified: true },
  { id: '3', username: 'dreamscape', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dream' },
  { id: '4', username: 'retro_fan', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=retro' },
  { id: '5', username: 'puzzle_pro', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=puzzle' },
  { id: '6', username: 'adventure_time', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=adventure' },
]

export const featuredGames: Game[] = [
  {
    id: '1',
    title: 'Neon Drift',
    description: 'Race through a cyberpunk cityscape in this high-speed arcade racer. Dodge obstacles, collect power-ups, and beat your best time.',
    thumbnail: 'https://picsum.photos/seed/neon/400/300',
    author: authors[0],
    plays: 15420,
    likes: 2340,
    createdAt: '2025-01-15',
    tags: ['racing', 'arcade', 'cyberpunk'],
    rating: 4.8,
    isFeatured: true,
  },
  {
    id: '2',
    title: 'Crystal Caverns',
    description: 'Explore procedurally generated caves filled with treasures and dangers. Solve puzzles to unlock ancient secrets.',
    thumbnail: 'https://picsum.photos/seed/crystal/400/300',
    author: authors[1],
    plays: 8932,
    likes: 1567,
    createdAt: '2025-01-20',
    tags: ['puzzle', 'adventure', 'exploration'],
    rating: 4.6,
    isFeatured: true,
  },
  {
    id: '3',
    title: 'Pixel Kingdom',
    description: 'Build and defend your pixelated kingdom from waves of enemies. Strategic tower defense meets city building.',
    thumbnail: 'https://picsum.photos/seed/kingdom/400/300',
    author: authors[2],
    plays: 12500,
    likes: 2100,
    createdAt: '2025-02-01',
    tags: ['strategy', 'tower-defense', 'pixel-art'],
    rating: 4.7,
    isFeatured: true,
  },
]

export const trendingGames: Game[] = [
  {
    id: '4',
    title: 'Gravity Flux',
    description: 'Manipulate gravity to solve mind-bending puzzles. Each level introduces new mechanics and challenges.',
    thumbnail: 'https://picsum.photos/seed/gravity/400/300',
    author: authors[3],
    plays: 6234,
    likes: 892,
    createdAt: '2025-02-05',
    tags: ['puzzle', 'physics', 'indie'],
    rating: 4.5,
  },
  {
    id: '5',
    title: 'Starfield Survivor',
    description: 'Survive endless waves of alien ships in this retro-inspired shooter. Upgrade your ship and aim for the high score.',
    thumbnail: 'https://picsum.photos/seed/starfield/400/300',
    author: authors[4],
    plays: 9876,
    likes: 1456,
    createdAt: '2025-01-28',
    tags: ['shooter', 'arcade', 'retro'],
    rating: 4.4,
  },
  {
    id: '6',
    title: 'Word Weaver',
    description: 'A relaxing word puzzle game with beautiful typography. Form words to tell stories and unlock new chapters.',
    thumbnail: 'https://picsum.photos/seed/word/400/300',
    author: authors[5],
    plays: 4521,
    likes: 723,
    createdAt: '2025-02-10',
    tags: ['word', 'puzzle', 'relaxing'],
    rating: 4.3,
  },
]

export const recentGames: Game[] = [
  {
    id: '7',
    title: 'Shadow Maze',
    description: 'Navigate through darkness using only sound and brief flashes of light. A unique audio-visual experience.',
    thumbnail: 'https://picsum.photos/seed/shadow/400/300',
    author: authors[0],
    plays: 1234,
    likes: 234,
    createdAt: '2025-02-14',
    tags: ['horror', 'puzzle', 'audio'],
    rating: 4.2,
  },
  {
    id: '8',
    title: 'Garden of Growth',
    description: 'Plant, nurture, and grow a magical garden. Cross-breed plants to discover rare species.',
    thumbnail: 'https://picsum.photos/seed/garden/400/300',
    author: authors[1],
    plays: 876,
    likes: 156,
    createdAt: '2025-02-14',
    tags: ['simulation', 'relaxing', 'nature'],
    rating: 4.6,
  },
  {
    id: '9',
    title: 'Mech Arena',
    description: 'Pilot massive mechs in fast-paced arena combat. Customize your loadout and dominate the battlefield.',
    thumbnail: 'https://picsum.photos/seed/mech/400/300',
    author: authors[2],
    plays: 2345,
    likes: 432,
    createdAt: '2025-02-13',
    tags: ['action', 'shooter', 'mech'],
    rating: 4.4,
  },
]

export const allGames: Game[] = [...featuredGames, ...trendingGames, ...recentGames]

export function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
  return num.toString()
}

export function getGameById(id: string): Game | undefined {
  return allGames.find(game => game.id === id)
}