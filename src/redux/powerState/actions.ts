import { ReduxActionUpdate } from 'twotter';

import ACTION_TYPES from './actionTypes';
import { status } from '.';

export const updatePowerState = (newStatus: status): ReduxActionUpdate => ({
  type: ACTION_TYPES.POWER_STATE,
  payload: { newStatus },
});
