import { ReduxActionUpdate } from 'twotter'
import { TwitchSetting, TwitchState } from '.'
import ACTION_TYPES from './actionTypes'
import initialState from './initialState'

export default (
  state: TwitchState = initialState,
  action: ReduxActionUpdate
) => {
  const { type, payload } = action

  const types = {
    [ACTION_TYPES.INITIAL]: (): TwitchState => ({
      ...state,
      ...payload.state,
    }),
    [ACTION_TYPES.ADD_AUTHENTICATION]: (): TwitchState => ({
      ...state,
      tokens: [...state.tokens, payload.token],
    }),
    [ACTION_TYPES.REMOVE_AUTHENTICATION]: (): TwitchState => ({
      ...state,
      tokens: state.tokens.filter((s: any) => s.id !== payload.token.id),
    }),
    [ACTION_TYPES.RENAME_AUTHENTICATION]: (): TwitchState => ({
      ...state,
      tokens: state.tokens.map(
        (s: any): TwitchSetting =>
          s.id === payload.token.id ? { ...s, name: payload.token.name } : s
      ),
    }),
    [ACTION_TYPES.REFRESH_AUTHENTICATION]: (): TwitchState => ({
      ...state,
      tokens: state.tokens.map((s: any) =>
        s.id === payload.token.id ? { ...s, ...payload.token } : s
      ),
    }),
  }

  return (types[type] ? types[type]() : state) as TwitchState
}
