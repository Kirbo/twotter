import { uuid } from 'twotter'

export interface ITwitchState {
  tokens: TwitchSetting[]
}

export type TwitchState = ITwitchState

export interface TwitchSetting {
  id: uuid
  accessToken: string
  refreshToken: string
  expiresIn: number
  expires: string
  name: string
  userId: any
  logo: any
  description: any
  broadcaster_type: any
}

export interface TwitchRefreshToken {
  id: uuid
  accessToken: string
  expiresIn: number
  expires: string
}

export * from './actions'
