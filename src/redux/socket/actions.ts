import { ReduxActionUpdate } from 'twotter'
import { SocketState } from '.'
import ACTION_TYPES from './actionTypes'

export const updateSocketState = (state: SocketState): ReduxActionUpdate => ({
  type: ACTION_TYPES.UPDATE_CONNECTION_STATE,
  payload: { state },
})
