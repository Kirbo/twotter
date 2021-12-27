import { ScopedActions } from 'twotter'
import { scopeActions } from '../helper'

export const SCOPE = 'powerState'

const ACTIONS = {
  INITIAL: 'INITIAL',
  POWER_STATE: 'POWER-STATE',
  IDLE_TIME: 'IDLE-TIME',
  UPDATE_PRESENCE: 'UPDATE-PRESENCE',
} as const

export default scopeActions(SCOPE, ACTIONS) as ScopedActions
