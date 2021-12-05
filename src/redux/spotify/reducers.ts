import { ReduxActionUpdate } from 'twotter';
import {
  NowPlayingState,
  SpotifyRefreshToken,
  SpotifySetting,
  SpotifyState,
} from '.';
import ACTION_TYPES from './actionTypes';
import initialState from './initialState';

export default (
  state: SpotifyState = initialState,
  action: ReduxActionUpdate
) => {
  const { type, payload } = action;

  const types = {
    [ACTION_TYPES.INITIAL]: (): SpotifyState => ({
      ...payload.state,
    }),
    [ACTION_TYPES.ADD_AUTHENTICATION]: (): SpotifyState => ({
      ...state,
      tokens: [...state.tokens, payload.token],
    }),
    [ACTION_TYPES.REMOVE_AUTHENTICATION]: (): SpotifyState => ({
      ...state,
      tokens: state.tokens.filter((s: SpotifySetting) => s.id !== payload.id),
    }),
    [ACTION_TYPES.RENAME_AUTHENTICATION]: (): SpotifyState => ({
      ...state,
      tokens: state.tokens.map(
        (s: SpotifySetting): SpotifySetting =>
          s.id === payload.id ? { ...s, name: payload.name } : s
      ),
    }),
    [ACTION_TYPES.UPDATE_AUTHENTICATION]: (): SpotifyState => ({
      ...state,
      tokens: state.tokens.map(
        (s: SpotifySetting): SpotifySetting =>
          s.id === payload.token.id ? { ...s, ...payload.token } : s
      ),
    }),
    [ACTION_TYPES.REFRESH_AUTHENTICATION]: (): SpotifyState => ({
      ...state,
      tokens: state.tokens.map(
        (s: SpotifyRefreshToken): SpotifySetting =>
          s.id === payload.token.id ? { ...s, ...payload.token } : s
      ),
    }),
    [ACTION_TYPES.NOW_PLAYING]: (): SpotifyState => {
      const nowPlaying = (state.nowPlaying || []).filter(
        (s: NowPlayingState) => s.tokenId !== payload.updateNowPlaying.tokenId
      );

      return {
        ...state,
        nowPlaying: [...nowPlaying, payload.updateNowPlaying],
      };
    },
    [ACTION_TYPES.SONG_CHANGED]: (): SpotifyState => {
      const nowPlaying = (state.nowPlaying || []).filter(
        (s: NowPlayingState) => s.tokenId !== payload.updateNowPlaying.tokenId
      );

      return {
        ...state,
        nowPlaying: [...nowPlaying, payload.updateNowPlaying],
      };
    },
    [ACTION_TYPES.SET_INTERVAL]: (): SpotifyState => ({
      ...state,
      interval: payload.interval,
    }),
  };

  return (types[type] ? types[type]() : state) as SpotifyState;
};
