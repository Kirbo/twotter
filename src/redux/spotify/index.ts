import { uuid } from 'twotter'

export type NowPlayingState = {
  tokenId: uuid
  artist: string
  album: string
  song: string
  progressMs: number
  durationMs: number
  isPlaying: boolean
  spotifyUrl: string
}

export interface SavedSpotifyState {
  tokens: SpotifySetting[]
  interval: number
}

export interface ISpotifyState extends SavedSpotifyState {
  nowPlaying: NowPlayingState[]
}

export type SpotifyState = ISpotifyState

export const SpotifyTokenStatuses = ['initial', 'fetching', 'fetched'] as const
export type SpotifyTokenStatus = typeof SpotifyTokenStatuses[number]

export interface SpotifySetting {
  id: uuid
  accessToken: string
  refreshToken: string
  expiresIn: number
  expires: string
  name: string
  userId: string
  images: any
  status: SpotifyTokenStatus
  webhook?: uuid
}

export interface SpotifyRefreshToken {
  id: uuid
  accessToken: string
  expiresIn: number
  expires: string
}

export interface SpotifyArtist {
  name: string
}

export * from './actions'
