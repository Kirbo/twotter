import { uuid } from 'twotter';

export type NowPlayingState = {
  tokenId: uuid;
  artist: string;
  album: string;
  song: string;
  progressMs: number;
  durationMs: number;
  isPlaying: boolean;
}

export interface ISpotifyState {
  tokens: SpotifySetting[];
  nowPlaying: NowPlayingState[];
  interval: number;
}

export type SpotifyState = ISpotifyState;

export interface SpotifySetting {
  id: uuid,
  accessToken: string,
  refreshToken: string,
  expiresIn: number,
  expires: string,
  name: string,
  userId: string,
  images: any,
}

export interface SpotifyRefreshToken {
  id: uuid,
  accessToken: string,
  expiresIn: number,
  expires: string,
}

export * from './actions';
