import { ReduxActionUpdate } from 'twotter'
import { SocketState } from '.'
import ACTION_TYPES from './actionTypes'
import initialState from './initialState'

export default (
  state: SocketState = initialState,
  action: ReduxActionUpdate
) => {
  const { type, payload } = action

  const types = {
    [ACTION_TYPES.UPDATE_CONNECTION_STATE]: (): SocketState => ({
      ...payload.state,
    }),
  }

  return (types[type] ? types[type]() : state) as SocketState
}
