import { ReduxActionUpdate } from 'twotter';

import ACTION_TYPES from './actionTypes';
import initialState from './initialState';
import { DiscordState } from '.';

export default (state: DiscordState = initialState, action: ReduxActionUpdate) => {
  const { type, payload } = action;

  const types = {
    [ACTION_TYPES.CREATE_SETTING]: (): DiscordState => ({
      ...state,
      discord: [ ...state.discord, payload.discord ],
    }),
    [ACTION_TYPES.DELETE_SETTING]: (): DiscordState => ({
      ...state,
      discord: state.discord.filter((s: any) => s.id !== payload.settingId),
    }),
  };

  return (types[type] ? types[type]() : state) as DiscordState;
};
