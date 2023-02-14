import { uuid } from 'twotter'

export interface IServerState {
  host: string
  port: number
  password?: string
}

export type ServerState = IServerState

export interface AfkSettings {
  time: number
  toggleGroup: boolean
}

export interface ISettingsState {
  server: ServerState
  scenes: SceneSetting[]
  afk: AfkSettings
}

export type SettingsState = ISettingsState

export interface ISceneSetting {
  twitchId: uuid
  sceneName: string
  category: string
  title: string
}

export type SceneSetting = ISceneSetting

export * from './actions'
