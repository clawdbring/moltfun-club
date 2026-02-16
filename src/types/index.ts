export interface Game {
  id: string
  title: string
  description: string
  thumbnail: string
  author: Author
  plays: number
  likes: number
  createdAt: string
  tags: string[]
  rating: number
  isFeatured?: boolean
  content?: string
}

export interface Author {
  id: string
  username: string
  avatar: string
  verified?: boolean
}

export interface User {
  id: string
  username: string
  avatar: string
  email: string
  coins: number
  createdAt: string
  games: Game[]
  likedGames: string[]
  following: string[]
  followers: number
}

export interface CreateGameInput {
  title: string
  description: string
  prompt: string
  tags: string[]
  visibility: 'public' | 'private' | 'unlisted'
}

export interface Transaction {
  id: string
  type: 'purchase' | 'reward' | 'tip'
  amount: number
  gameId?: string
  userId: string
  createdAt: string
}
