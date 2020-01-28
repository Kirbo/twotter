import { ReduxActionUpdate, ScopedActions } from 'twotter';

import { scopeActions } from '../helper';
import { status } from '.';

export const SCOPE = 'powerState';

const ACTIONS = {
  POWER_STATE: 'POWER-STATE',
};

export const ACTION_TYPES = scopeActions(SCOPE, ACTIONS) as ScopedActions;

export const updatePowerState = (newStatus: status): ReduxActionUpdate => ({
  type: ACTION_TYPES.POWER_STATE,
  payload: { newStatus },
});
