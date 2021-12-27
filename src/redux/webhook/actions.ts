import { ReduxActionUpdate } from 'twotter'
import { v4 as uuid } from 'uuid'
import {
  WebhookMessage,
  WebhookMessageParams,
  WebhookParams,
  WebhookSetting,
} from '.'
import ACTION_TYPES from './actionTypes'

export const initial = (state: WebhookSetting): ReduxActionUpdate => ({
  type: ACTION_TYPES.INITIAL,
  payload: { state },
})

export const addWebhook = (webhook: WebhookParams): ReduxActionUpdate => ({
  type: ACTION_TYPES.ADD_WEBHOOK,
  payload: {
    webhook: {
      id: uuid(),
      ...webhook,
    },
  },
})

export const updateWebhook = (webhook: WebhookSetting): ReduxActionUpdate => ({
  type: ACTION_TYPES.UPDATE_WEBHOOK,
  payload: { webhook },
})

export const removeWebhook = (webhook: WebhookSetting): ReduxActionUpdate => ({
  type: ACTION_TYPES.REMOVE_WEBHOOK,
  payload: { webhook },
})

export const addMessage = (
  message: WebhookMessageParams
): ReduxActionUpdate => ({
  type: ACTION_TYPES.ADD_MESSAGE,
  payload: {
    message: {
      id: uuid(),
      ...message,
    },
  },
})

export const updateMessage = (message: WebhookMessage): ReduxActionUpdate => ({
  type: ACTION_TYPES.UPDATE_MESSAGE,
  payload: { message },
})

export const removeMessage = (message: WebhookMessage): ReduxActionUpdate => ({
  type: ACTION_TYPES.REMOVE_MESSAGE,
  payload: { message },
})
