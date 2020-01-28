import { ReduxActionUpdate } from 'twotter';

import ACTION_TYPES from './actionTypes';
import { SpotifySetting } from '.';

export const addAuthentication = (token: SpotifySetting): ReduxActionUpdate => ({
  type: ACTION_TYPES.ADD_AUTHENTICATION,
  payload: { token },
});

export const removeAuthentication = (token: SpotifySetting): ReduxActionUpdate => ({
  type: ACTION_TYPES.REMOVE_AUTHENTICATION,
  payload: { token },
});

export const renameAuthentication = (token: SpotifySetting): ReduxActionUpdate => ({
  type: ACTION_TYPES.RENAME_AUTHENTICATION,
  payload: { token },
});
