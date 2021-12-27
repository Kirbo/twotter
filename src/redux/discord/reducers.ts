import { ReduxActionUpdate } from 'twotter'
import { DiscordRefreshToken, DiscordSetting, DiscordState } from '.'
import ACTION_TYPES from './actionTypes'
import initialState from './initialState'

export default (
  state: DiscordState = initialState,
  action: ReduxActionUpdate
) => {
  const { type, payload } = action

  const types = {
    [ACTION_TYPES.INITIAL]: (): DiscordState => ({
      ...state,
      ...payload.state,
    }),
    [ACTION_TYPES.ADD_AUTHENTICATION]: (): DiscordState => ({
      ...state,
      tokens: [...state.tokens, payload.token],
    }),
    [ACTION_TYPES.REMOVE_AUTHENTICATION]: (): DiscordState => ({
      ...state,
      tokens: state.tokens.filter((s: any) => s.id !== payload.id),
    }),
    [ACTION_TYPES.RENAME_AUTHENTICATION]: (): DiscordState => ({
      ...state,
      tokens: state.tokens.map(
        (s: any): DiscordSetting =>
          s.id === payload.id ? { ...s, name: payload.name } : s
      ),
    }),
    [ACTION_TYPES.REFRESH_AUTHENTICATION]: (): DiscordState => ({
      ...state,
      tokens: state.tokens.map(
        (s: any): DiscordRefreshToken =>
          s.id === payload.token.id ? { ...s, ...payload.token } : s
      ),
    }),
  }

  return (types[type] ? types[type]() : state) as DiscordState
}
