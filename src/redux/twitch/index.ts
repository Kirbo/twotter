import { uuid } from 'twotter';

export interface ITwitchState {
  tokens: object[];
}

export type TwitchState = ITwitchState;

export interface TwitchSetting {
  id: uuid,
  accessToken: string,
  name?: string,
}

export * from './actions';
