import { uuid } from 'twotter';

export interface ITwitchState {
  tokens: object[];
}

export type TwitchState = ITwitchState;

export interface TwitchSetting {
  id: uuid,
  accessToken: string,
  refreshToken?: string,
  expiresIn?: number,
  expires?: string,
  name?: string,
}

export interface TwitchRefreshToken {
  id: uuid,
  refreshToken: string,
  expiresIn: number,
  expires: string,
}

export * from './actions';
