import { ReduxActionUpdate } from 'twotter';

import ACTION_TYPES from './actionTypes';
import initialState from './initialState';
import { TwitchState } from '.';

export default (state: TwitchState = initialState, action: ReduxActionUpdate) => {
  const { type, payload } = action;

  const types = {
    [ACTION_TYPES.CREATE_SETTING]: (): TwitchState => ({
      ...state,
      twitch: [...state.twitch, payload.twitch],
    }),
    [ACTION_TYPES.DELETE_SETTING]: (): TwitchState => ({
      ...state,
      twitch: state.twitch.filter((s: any) => s.id !== payload.settingId),
    }),
  };

  return (types[type] ? types[type]() : state) as TwitchState;
};
