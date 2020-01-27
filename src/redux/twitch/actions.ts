import { ReduxActionUpdate } from 'twotter';

import ACTION_TYPES from './actionTypes';

export const createSetting = (twitch: object = {}): ReduxActionUpdate => ({
  type: ACTION_TYPES.CREATE_SETTING,
  payload: { twitch },
});

export const deleteSetting = (twitch: object = {}): ReduxActionUpdate => ({
  type: ACTION_TYPES.DELETE_SETTING,
  payload: { twitch },
});
