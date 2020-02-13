import { ReduxActionUpdate } from 'twotter';

import ACTION_TYPES from './actionTypes';
import initialState from './initialState';
import { SettingsState } from '.';

export default (state: SettingsState = initialState, action: ReduxActionUpdate) => {
  const { type, payload } = action;

  const types = {
    [ACTION_TYPES.INITIAL]: (): SettingsState => ({
      ...payload.state,
    }),
    [ACTION_TYPES.SAVE_SERVER]: (): SettingsState => ({
      ...state,
      server: payload.server,
    }),
    [ACTION_TYPES.ADD_SETTING]: (): SettingsState => ({
      ...state,
      scenes: [...state.scenes, payload.setting],
    }),
    [ACTION_TYPES.REMOVE_SETTING]: (): SettingsState => ({
      ...state,
      scenes: state.scenes.filter((s: any) => s.id !== payload.settingId),
    }),
  };

  return (types[type] ? types[type]() : state) as SettingsState;
};
