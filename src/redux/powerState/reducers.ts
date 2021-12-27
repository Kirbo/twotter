import { ReduxActionUpdate } from 'twotter'
import { PowerState } from '.'
import ACTION_TYPES from './actionTypes'
import initialState from './initialState'

export default (
  state: PowerState = initialState,
  action: ReduxActionUpdate
) => {
  const { type, payload } = action

  const types = {
    [ACTION_TYPES.INITIAL]: (): PowerState => ({
      ...state,
      powerState: payload.newStatus,
    }),
    [ACTION_TYPES.POWER_STATE]: (): PowerState => ({
      ...state,
      powerState: payload.newStatus,
    }),
    [ACTION_TYPES.IDLE_TIME]: (): PowerState => ({
      ...state,
      idleTime: payload.idleTime,
    }),
    [ACTION_TYPES.UPDATE_PRESENCE]: (): PowerState => ({
      ...state,
      presence: payload.presence,
    }),
  }

  return (types[type] ? types[type]() : state) as PowerState
}
