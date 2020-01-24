import { ReduxActionUpdate } from 'twitcher';

import ACTION_TYPES from './actionTypes';
import initialState from './initialState';
import { SettingsState } from '.';

export default (state: SettingsState = initialState, action: ReduxActionUpdate) => {
  const { type, payload } = action;

  const types = {
    [ACTION_TYPES.SAVE_SERVER]: (): SettingsState => ({
      ...state,
      server: payload.server,
    }),
    [ACTION_TYPES.CREATE_SETTING]: (): SettingsState => ({
      ...state,
      scenes: [ ...state.scenes, payload.setting ],
    }),
    // [ACTION_TYPES.DELETE_SETTING]: (): SettingsState => ({
    //   ...state,
    //   scenes: state.scenes.filter((s) => s.id !== payload.settingId),
    // }),
  };

  return (types[type] ? types[type]() : state) as SettingsState;
};
