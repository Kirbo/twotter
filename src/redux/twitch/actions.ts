import { ReduxActionUpdate } from 'twotter';

import ACTION_TYPES from './actionTypes';
import { TwitchSetting, TwitchRefreshToken } from '.';

export const initial = (state: TwitchSetting): ReduxActionUpdate => ({
  type: ACTION_TYPES.INITIAL,
  payload: { state },
});

export const addAuthentication = (token: TwitchSetting): ReduxActionUpdate => ({
  type: ACTION_TYPES.ADD_AUTHENTICATION,
  payload: { token },
});

export const removeAuthentication = (
  token: TwitchSetting
): ReduxActionUpdate => ({
  type: ACTION_TYPES.REMOVE_AUTHENTICATION,
  payload: { token },
});

export const renameAuthentication = (
  token: TwitchSetting
): ReduxActionUpdate => ({
  type: ACTION_TYPES.RENAME_AUTHENTICATION,
  payload: { token },
});

export const refreshAuthentication = (
  token: TwitchRefreshToken
): ReduxActionUpdate => ({
  type: ACTION_TYPES.REFRESH_AUTHENTICATION,
  payload: { token },
});
