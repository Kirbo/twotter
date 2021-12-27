import { ReduxActionUpdate } from 'twotter'
import { WebhookState } from '.'
import ACTION_TYPES from './actionTypes'
import initialState from './initialState'

export default (
  state: WebhookState = initialState,
  action: ReduxActionUpdate
) => {
  const { type, payload } = action

  const types = {
    [ACTION_TYPES.INITIAL]: () => ({
      ...state,
      ...payload.state,
    }),
    [ACTION_TYPES.ADD_WEBHOOK]: () => ({
      ...state,
      webhooks: [...state.webhooks, payload.webhook],
    }),
    [ACTION_TYPES.REMOVE_WEBHOOK]: () => ({
      ...state,
      webhooks: state.webhooks.filter(s => s.id !== payload.webhook.id),
    }),
    [ACTION_TYPES.UPDATE_WEBHOOK]: () => ({
      ...state,
      webhooks: state.webhooks.map(s =>
        s.id === payload.webhook.id ? payload.webhook : s
      ),
    }),
    [ACTION_TYPES.ADD_MESSAGE]: () => ({
      ...state,
      messages: [...state.messages, payload.message],
    }),
    [ACTION_TYPES.REMOVE_MESSAGE]: () => ({
      ...state,
      messages: state.messages.filter(s => s.id !== payload.message.id),
    }),
    [ACTION_TYPES.UPDATE_MESSAGE]: () => ({
      ...state,
      messages: state.messages.map(s =>
        s.id === payload.message.id ? payload.message : s
      ),
    }),
  }

  return (types[type] ? types[type]() : state) as WebhookState
}
