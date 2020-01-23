import { ReduxAction, ScopedActions } from 'twitcher';

import { scopeActions } from '../helper';
import { status } from '.';

const SCOPE = 'powerState';

const ACTIONS = {
  POWER_STATE: 'POWER-STATE',
};

export const ACTION_TYPES = scopeActions(SCOPE, ACTIONS) as ScopedActions;

export const updatePowerState = (newStatus: status): ReduxAction => ({
  type: ACTION_TYPES.POWER_STATE,
  payload: { newStatus },
});
