import { ReduxActionUpdate } from 'twotter';

import ACTION_TYPES from './actionTypes';
import initialState from './initialState';
import { SpotifyState } from '.';

export default (state: SpotifyState = initialState, action: ReduxActionUpdate) => {
  const { type, payload } = action;

  const types = {
    [ACTION_TYPES.CREATE_SETTING]: (): SpotifyState => ({
      ...state,
      spotify: [...state.spotify, payload.spotify ],
    }),
    [ACTION_TYPES.DELETE_SETTING]: (): SpotifyState => ({
      ...state,
      spotify: state.spotify.filter((s: any) => s.id !== payload.settingId),
    }),
  };

  return (types[type] ? types[type]() : state) as SpotifyState;
};
