import { ReduxActionUpdate } from 'twotter'
import { Presence, status } from '.'
import ACTION_TYPES from './actionTypes'

export const initial = (newStatus: status): ReduxActionUpdate => ({
  type: ACTION_TYPES.INITIAL,
  payload: { newStatus },
})

export const updatePowerState = (newStatus: status): ReduxActionUpdate => ({
  type: ACTION_TYPES.POWER_STATE,
  payload: { newStatus },
})

export const updateIdleTime = (idleTime: number): ReduxActionUpdate => ({
  type: ACTION_TYPES.IDLE_TIME,
  payload: { idleTime },
})

export const updatePresence = (presence: Presence): ReduxActionUpdate => ({
  type: ACTION_TYPES.UPDATE_PRESENCE,
  payload: { presence },
})
