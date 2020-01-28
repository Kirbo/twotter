import { uuid } from 'twotter';

export interface ISpotifyState {
  tokens: object[];
}

export type SpotifyState = ISpotifyState;

export interface SpotifySetting {
  id: uuid,
  accessToken: string,
  name?: string,
}

export * from './actions';
