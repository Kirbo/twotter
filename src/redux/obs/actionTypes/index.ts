import { ScopedActions } from 'twotter';

import { scopeActions } from '../../helper';

import connection from './connection';
import status from './status';
import scenes from './scenes';

export const SCOPE = 'obs';

const ACTIONS = {
  INITIAL: 'INITIAL',
  ...connection,
  ...status,
  ...scenes,
};

export default scopeActions(SCOPE, ACTIONS) as ScopedActions;
