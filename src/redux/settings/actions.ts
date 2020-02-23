import { ReduxActionUpdate } from 'twotter';

import ACTION_TYPES from './actionTypes';
import { ServerState } from '.';

export const initial = (state: ServerState): ReduxActionUpdate => ({
  type: ACTION_TYPES.INITIAL,
  payload: { state },
});

export const saveServer = (server: ServerState): ReduxActionUpdate => ({
  type: ACTION_TYPES.SAVE_SERVER,
  payload: { server },
});

export const addSetting = (setting: object = {}): ReduxActionUpdate => ({
  type: ACTION_TYPES.ADD_SETTING,
  payload: { setting },
});

export const removeSetting = (setting: object = {}): ReduxActionUpdate => ({
  type: ACTION_TYPES.REMOVE_SETTING,
  payload: { setting },
});

export const saveSetting = (setting: object = {}): ReduxActionUpdate => ({
  type: ACTION_TYPES.SAVE_SETTING,
  payload: { setting },
});
