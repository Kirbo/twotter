import { Action, Store } from 'redux';

import { OBSState } from '../src/redux/obs';
import { SettingsState } from '../src/redux/settings';
import { PowerState } from '../src/redux/powerState';
import { DiscordState } from '../src/redux/discord';
import { TwitchState } from '../src/redux/twitch';
import { SpotifyState } from '../src/redux/spotify';

interface GenericObject {
  [key: string]: any
}

export interface TwotterStore extends Store {
  runSaga: any;
  close: any;
}

export type Intervals = GenericObject;
export type ScopedActions = GenericObject;
export type Actions = GenericObject;
export type ReduxActionPayload = GenericObject;

export interface ReduxActionUpdate extends Action {
  type: any,
  payload: ReduxActionPayload,
}

export interface ReduxActionRequest extends Action {
  type: any,
}

export interface Scene {
  domain: string,
  email_domain: string,
  emojis: GenericObject[],
  enabled: boolean,
  icon: GenericObject[],
  id: string,
  name: string,
  profile: GenericObject[],
  token: string,
}

export interface RootState {
  router: any,
  powerState: PowerState,
  obs: OBSState,
  settings: SettingsState,
  discord: DiscordState,
  twitch: TwitchState,
  spotify: SpotifyState,
}
