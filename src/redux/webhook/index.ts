import { uuid } from 'twotter';

export interface IWebhookState {
  webhooks: WebhookSetting[];
}

export type WebhookState = IWebhookState;

export interface WebhookParams {
  name: string;
  url: string;
  enabled: boolean;
}

export interface WebhookSetting extends WebhookParams {
  id: uuid;
}

export * from './actions';
