import { uuid } from 'twotter';

export interface IDiscordState {
  tokens: object[];
}

export type DiscordState = IDiscordState;

export interface DiscordSetting {
  id: uuid,
  accessToken: string,
  refreshToken: string,
  expiresIn: number,
  expires: string,
  name: string,
  userId: any,
  avatar: any,
}

export interface DiscordRefreshToken {
  id: uuid,
  accessToken: string,
  expiresIn: number,
  expires: string,
}

export * from './actions';
