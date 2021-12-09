import { ScopedActions } from 'twotter'
import { scopeActions } from '../helper'

export const SCOPE = 'socket'

const ACTIONS = {
  UPDATE_CONNECTION_STATE: 'UPDATE-CONNECTION-STATE',
}

export default scopeActions(SCOPE, ACTIONS) as ScopedActions
