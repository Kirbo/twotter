import { uuid } from 'twotter';

export const WebhookHooks = {
  SCENES: 'SCENES',
  NOW_PLAYING: 'NOW-PLAYING',
};

export interface IWebhookState {
  webhooks: WebhookSetting[];
}

export type WebhookState = IWebhookState;

export interface WebhookParams {
  name: string;
  url: string;
  enabled: boolean;
  hooks?: string[];
}

export interface WebhookSetting extends WebhookParams {
  id: uuid;
}

export * from './actions';
