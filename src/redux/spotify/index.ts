import { uuid } from 'twotter';

export type NowPlayingState = {
  artist: string;
  album: string;
  song: string;
  progressMs: number;
  durationMs: number;
  isPlaying: boolean;
}

export interface ISpotifyState {
  tokens: SpotifySetting[];
}

export type SpotifyState = ISpotifyState;

export interface SpotifySetting {
  id: uuid,
  accessToken: string,
  refreshToken: string,
  expiresIn: number,
  expires: string,
  name: string,
  nowPlaying: NowPlayingState,
}

export interface SpotifyRefreshToken {
  id: uuid,
  refreshToken: string,
  expiresIn: number,
  expires: string,
}

export * from './actions';
