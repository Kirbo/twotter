import { Action, Store } from 'redux'
import { DiscordState } from '../src/redux/discord'
import { OBSState } from '../src/redux/obs'
import { PowerState } from '../src/redux/powerState'
import { SettingsState } from '../src/redux/settings'
import { SocketState } from '../src/redux/socket'
import { SpotifyState } from '../src/redux/spotify'
import { TwitchState } from '../src/redux/twitch'
import { WebhookState } from '../src/redux/webhook'

interface GenericObject {
  [key: string]: any
}

export interface TwotterStore extends Store {
  runSaga: any
  close: any
}

export type Intervals = GenericObject
export type ScopedActions = GenericObject
export type Actions = GenericObject
export type ReduxActionPayload = GenericObject

export interface ReduxActionUpdate extends Action {
  type: any
  payload: ReduxActionPayload
}

export interface ReduxActionRequest extends Action {
  type: any
}

export type uuid = string

export interface RootState {
  router: any
  powerState: PowerState
  obs: OBSState
  settings: SettingsState
  discord: DiscordState
  twitch: TwitchState
  socket: SocketState
  spotify: SpotifyState
  webhook: WebhookState
}
