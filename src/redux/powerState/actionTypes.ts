import { ScopedActions } from 'twotter';

import { scopeActions } from '../helper';

export const SCOPE = 'powerState';

const ACTIONS = {
  INITIAL: 'INITIAL',
  POWER_STATE: 'POWER-STATE',
};

export default scopeActions(SCOPE, ACTIONS) as ScopedActions;
