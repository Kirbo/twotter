import { ScopedActions } from 'twitcher';

import { scopeActions } from '../helper';

const SCOPE = 'connection';

const ACTIONS = {
  CONNECT: 'CONNECT',
  DISCONNECT: 'DISCONNECT',
  CONNECTION_STATE: 'CONNECTION-STATE',
};

export default scopeActions(SCOPE, ACTIONS) as ScopedActions;
