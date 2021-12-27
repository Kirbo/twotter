import { uuid } from 'twotter'

export const WebhookHooks = {
  SCENE_CHANGE: 'SCENE-CHANGE',
  STREAM_STARTING: 'STREAM-STARTING',
  // STREAM_STOPPED: 'STREAM-STOPPED',
  NOW_PLAYING: 'NOW-PLAYING',
} as const

export type WebhookHook = typeof WebhookHooks[keyof typeof WebhookHooks]

export interface IWebhookState {
  webhooks: WebhookSetting[]
  messages: WebhookMessage[]
}

export type WebhookState = IWebhookState

export interface WebhookParams {
  name: string
  url: string
  enabled: boolean
  hooks?: string[]
  twitchIds?: uuid[]
  messageIds?: uuid[]
}

export interface WebhookSetting extends WebhookParams {
  id: uuid
}

export interface WebhookMessageParams {
  name: string
  hook: string
  withCategory: string
  withoutCategory: string
}

export interface WebhookMessage extends WebhookMessageParams {
  id: uuid
}

export * from './actions'
