import { ReduxActionUpdate } from 'twotter';
import { WebhookSetting, WebhookState } from '.';
import ACTION_TYPES from './actionTypes';
import initialState from './initialState';

export default (
  state: WebhookState = initialState,
  action: ReduxActionUpdate
) => {
  const { type, payload } = action;

  const types = {
    [ACTION_TYPES.INITIAL]: (): WebhookState => ({
      ...payload.state,
    }),
    [ACTION_TYPES.ADD_WEBHOOK]: (): WebhookState => ({
      ...state,
      webhooks: [...state.webhooks, payload.webhook],
    }),
    [ACTION_TYPES.REMOVE_WEBHOOK]: (): WebhookState => ({
      ...state,
      webhooks: state.webhooks.filter((s: any) => s.id !== payload.id),
    }),
    [ACTION_TYPES.RENAME_WEBHOOK]: (): WebhookState => ({
      ...state,
      webhooks: state.webhooks.map(
        (s: any): WebhookSetting =>
          s.id === payload.id ? { ...s, name: payload.name } : s
      ),
    }),
  };

  return (types[type] ? types[type]() : state) as WebhookState;
};
