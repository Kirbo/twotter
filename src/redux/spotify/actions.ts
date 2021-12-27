import { ReduxActionUpdate } from 'twotter'
import { NowPlayingState, SpotifyRefreshToken, SpotifySetting } from '.'
import ACTION_TYPES from './actionTypes'

export const initial = (state: SpotifySetting): ReduxActionUpdate => ({
  type: ACTION_TYPES.INITIAL,
  payload: { state },
})

export const addAuthentication = (
  token: SpotifySetting
): ReduxActionUpdate => ({
  type: ACTION_TYPES.ADD_AUTHENTICATION,
  payload: { token },
})

export const removeAuthentication = (
  token: SpotifySetting
): ReduxActionUpdate => ({
  type: ACTION_TYPES.REMOVE_AUTHENTICATION,
  payload: { token },
})

export const updateAuthentication = (
  token: SpotifySetting
): ReduxActionUpdate => ({
  type: ACTION_TYPES.UPDATE_AUTHENTICATION,
  payload: { token },
})

export const renameAuthentication = (
  token: SpotifySetting
): ReduxActionUpdate => ({
  type: ACTION_TYPES.RENAME_AUTHENTICATION,
  payload: { token },
})

export const refreshAuthentication = (
  token: SpotifyRefreshToken
): ReduxActionUpdate => ({
  type: ACTION_TYPES.REFRESH_AUTHENTICATION,
  payload: { token },
})

export const refreshAuthenticationStatus = (
  instance: SpotifySetting
): ReduxActionUpdate => ({
  type: ACTION_TYPES.REFRESH_AUTHENTICATION_UPDATE,
  payload: { instance },
})

export const nowPlaying = (
  updateNowPlaying: NowPlayingState
): ReduxActionUpdate => ({
  type: ACTION_TYPES.NOW_PLAYING,
  payload: { updateNowPlaying },
})

export const songChanged = (
  updateNowPlaying: NowPlayingState
): ReduxActionUpdate => ({
  type: ACTION_TYPES.SONG_CHANGED,
  payload: { updateNowPlaying },
})

export const updateInterval = (interval: number): ReduxActionUpdate => ({
  type: ACTION_TYPES.SET_INTERVAL,
  payload: { interval },
})

export const updateTokenSettings = (
  token: SpotifySetting
): ReduxActionUpdate => ({
  type: ACTION_TYPES.UPDATE_TOKEN_SETTINGS,
  payload: { token },
})
