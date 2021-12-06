import { ReduxActionUpdate } from 'twotter';
import { WebhookState } from '.';
import ACTION_TYPES from './actionTypes';
import initialState from './initialState';

export default (
  state: WebhookState = initialState,
  action: ReduxActionUpdate
) => {
  const { type, payload } = action;

  const types = {
    [ACTION_TYPES.INITIAL]: () => ({
      ...payload.state,
    }),
    [ACTION_TYPES.ADD_WEBHOOK]: () => ({
      ...state,
      webhooks: [...state.webhooks, payload.webhook],
    }),
    [ACTION_TYPES.REMOVE_WEBHOOK]: () => ({
      ...state,
      webhooks: state.webhooks.filter((s) => s.id !== payload.webhook.id),
    }),
    [ACTION_TYPES.UPDATE_WEBHOOK]: () => ({
      ...state,
      webhooks: state.webhooks.map((s) =>
        s.id === payload.webhook.id ? payload.webhook : s
      ),
    }),
  };

  return (types[type] ? types[type]() : state) as WebhookState;
};
