import { ReduxActionUpdate } from 'twotter';

import ACTION_TYPES from './actionTypes';
import initialState from './initialState';
import { SpotifyState, SpotifySetting } from '.';

export default (state: SpotifyState = initialState, action: ReduxActionUpdate) => {
  const { type, payload } = action;

  const types = {
    [ACTION_TYPES.ADD_AUTHENTICATION]: (): SpotifyState => ({
      ...state,
      tokens: [...state.tokens, payload.token],
    }),
    [ACTION_TYPES.REMOVE_AUTHENTICATION]: (): SpotifyState => ({
      ...state,
      tokens: state.tokens.filter((s: any) => s.id !== payload.id),
    }),
    [ACTION_TYPES.RENAME_AUTHENTICATION]: (): SpotifyState => ({
      ...state,
      tokens: state.tokens.map((s: any): SpotifySetting => (s.id === payload.id ? { ...s, name: payload.name, } : s)),
    }),
  };

  return (types[type] ? types[type]() : state) as SpotifyState;
};
