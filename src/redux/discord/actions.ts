import { ReduxActionUpdate } from 'twotter';

import ACTION_TYPES from './actionTypes';

export const createSetting = (discord: object = {}): ReduxActionUpdate => ({
  type: ACTION_TYPES.CREATE_SETTING,
  payload: { discord },
});

export const deleteSetting = (discord: object = {}): ReduxActionUpdate => ({
  type: ACTION_TYPES.DELETE_SETTING,
  payload: { discord },
});
