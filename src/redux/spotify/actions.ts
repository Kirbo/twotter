import { ReduxActionUpdate } from 'twotter';

import ACTION_TYPES from './actionTypes';

export const createSetting = (spotify: object = {}): ReduxActionUpdate => ({
  type: ACTION_TYPES.CREATE_SETTING,
  payload: { spotify },
});

export const deleteSetting = (spotify: object = {}): ReduxActionUpdate => ({
  type: ACTION_TYPES.DELETE_SETTING,
  payload: { spotify },
});
