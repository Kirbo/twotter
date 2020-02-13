import { ReduxActionUpdate } from 'twotter';

import ACTION_TYPES from './actionTypes';
import { status } from '.';

export const initial = (newStatus: status): ReduxActionUpdate => ({
  type: ACTION_TYPES.INITIAL,
  payload: { newStatus },
});

export const updatePowerState = (newStatus: status): ReduxActionUpdate => ({
  type: ACTION_TYPES.POWER_STATE,
  payload: { newStatus },
});
