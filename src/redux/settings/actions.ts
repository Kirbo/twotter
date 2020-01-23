import { ReduxAction } from 'twitcher';

import ACTION_TYPES from './actionTypes';
import { ServerState } from '.';

export const saveServer = (connection: ServerState): ReduxAction => ({
  type: ACTION_TYPES.SAVE_SERVER,
  payload: { connection },
});

export const createSetting = (setting: object = {}): ReduxAction => ({
  type: ACTION_TYPES.CREATE_SETTING,
  payload: { setting },
});

export const deleteSetting = (setting: object = {}): ReduxAction => ({
  type: ACTION_TYPES.DELETE_SETTING,
  payload: { setting },
});
