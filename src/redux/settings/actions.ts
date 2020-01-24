import { ReduxActionUpdate } from 'twitcher';

import ACTION_TYPES from './actionTypes';
import { ServerState } from '.';

export const saveServer = (server: ServerState): ReduxActionUpdate => ({
  type: ACTION_TYPES.SAVE_SERVER,
  payload: { server },
});

export const createSetting = (setting: object = {}): ReduxActionUpdate => ({
  type: ACTION_TYPES.CREATE_SETTING,
  payload: { setting },
});

export const deleteSetting = (setting: object = {}): ReduxActionUpdate => ({
  type: ACTION_TYPES.DELETE_SETTING,
  payload: { setting },
});
