import { ScopedActions } from 'twitcher';

import { scopeActions } from '../helper';

const SCOPE = 'obs';

const ACTIONS = {
  STREAMING: 'STREAMING',
  RECORDING: 'RECORDING',
};

export default scopeActions(SCOPE, ACTIONS) as ScopedActions;
