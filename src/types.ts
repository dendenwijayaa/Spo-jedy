// types.ts - Shared TypeScript interfaces for the SpoJeDy app

export interface Song {
  id: number
  title: string
  artist: string
  album: string
  image: string
  audio?: string
  video: string
  duration: string
  year: string
}

export type Theme = 'dark' | 'light'
