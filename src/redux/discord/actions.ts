import { ReduxActionUpdate } from 'twotter';

import ACTION_TYPES from './actionTypes';
import { DiscordSetting, DiscordRefreshToken } from '.';

export const initial = (state: DiscordSetting): ReduxActionUpdate => ({
  type: ACTION_TYPES.INITIAL,
  payload: { state },
});

export const addAuthentication = (
  token: DiscordSetting
): ReduxActionUpdate => ({
  type: ACTION_TYPES.ADD_AUTHENTICATION,
  payload: { token },
});

export const removeAuthentication = (
  token: DiscordSetting
): ReduxActionUpdate => ({
  type: ACTION_TYPES.REMOVE_AUTHENTICATION,
  payload: { token },
});

export const renameAuthentication = (
  token: DiscordSetting
): ReduxActionUpdate => ({
  type: ACTION_TYPES.RENAME_AUTHENTICATION,
  payload: { token },
});

export const refreshAuthentication = (
  token: DiscordRefreshToken
): ReduxActionUpdate => ({
  type: ACTION_TYPES.REFRESH_AUTHENTICATION,
  payload: { token },
});
