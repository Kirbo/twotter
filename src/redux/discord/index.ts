import { uuid } from 'twotter';

export interface IDiscordState {
  tokens: object[];
}

export type DiscordState = IDiscordState;

export interface DiscordSetting {
  id: uuid,
  accessToken: string,
  name?: string,
}

export * from './actions';
