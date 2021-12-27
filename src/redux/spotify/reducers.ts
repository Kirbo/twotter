import { ReduxActionUpdate } from 'twotter'
import {
  NowPlayingState,
  SpotifyRefreshToken,
  SpotifySetting,
  SpotifyState,
} from '.'
import ACTION_TYPES from './actionTypes'
import initialState from './initialState'

export default (
  state: SpotifyState = initialState,
  action: ReduxActionUpdate
) => {
  const { type, payload } = action

  const types = {
    [ACTION_TYPES.INITIAL]: (): SpotifyState => ({
      ...state,
      ...payload.state,
    }),
    [ACTION_TYPES.ADD_AUTHENTICATION]: (): SpotifyState => ({
      ...state,
      tokens: [...state.tokens, payload.token],
    }),
    [ACTION_TYPES.REMOVE_AUTHENTICATION]: (): SpotifyState => ({
      ...state,
      tokens: state.tokens.filter(
        (token: SpotifySetting) => token.id !== payload.id
      ),
    }),
    [ACTION_TYPES.RENAME_AUTHENTICATION]: (): SpotifyState => ({
      ...state,
      tokens: state.tokens.map(
        (token: SpotifySetting): SpotifySetting =>
          token.id === payload.id ? { ...token, name: payload.name } : token
      ),
    }),
    [ACTION_TYPES.UPDATE_AUTHENTICATION]: (): SpotifyState => ({
      ...state,
      tokens: state.tokens.map(
        (token: SpotifySetting): SpotifySetting =>
          token.id === payload.token.id ? { ...token, ...payload.token } : token
      ),
    }),
    [ACTION_TYPES.REFRESH_AUTHENTICATION]: (): SpotifyState => ({
      ...state,
      tokens: state.tokens.map(
        (token: SpotifyRefreshToken): SpotifySetting =>
          token.id === payload.token.id
            ? { ...token, ...payload.token, status: 'fetched' }
            : token
      ),
    }),
    [ACTION_TYPES.REFRESH_AUTHENTICATION_UPDATE]: (): SpotifyState => ({
      ...state,
      tokens: state.tokens.map(
        (token: SpotifySetting): SpotifySetting =>
          token.id === payload.instance.id
            ? { ...token, status: 'fetching' }
            : token
      ),
    }),
    [ACTION_TYPES.NOW_PLAYING]: (): SpotifyState => {
      const nowPlaying = (state.nowPlaying || []).filter(
        (token: NowPlayingState) =>
          token.tokenId !== payload.updateNowPlaying.tokenId
      )

      return {
        ...state,
        nowPlaying: [...nowPlaying, payload.updateNowPlaying],
      }
    },
    [ACTION_TYPES.SONG_CHANGED]: (): SpotifyState => {
      const nowPlaying = (state.nowPlaying || []).filter(
        (token: NowPlayingState) =>
          token.tokenId !== payload.updateNowPlaying.tokenId
      )

      return {
        ...state,
        nowPlaying: [...nowPlaying, payload.updateNowPlaying],
      }
    },
    [ACTION_TYPES.SET_INTERVAL]: (): SpotifyState => ({
      ...state,
      interval: payload.interval,
    }),
    [ACTION_TYPES.UPDATE_TOKEN_SETTINGS]: (): SpotifyState => ({
      ...state,
      tokens: state.tokens.map(
        (token: SpotifySetting): SpotifySetting =>
          token.id === payload.token.id ? { ...token, ...payload.token } : token
      ),
    }),
  }

  return (types[type] ? types[type]() : state) as SpotifyState
}
