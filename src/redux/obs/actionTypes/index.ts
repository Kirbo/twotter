import { ScopedActions } from 'twitcher';

import { scopeActions } from '../../helper';

import connection from './connection';
import status from './status';
import scenes from './scenes';

const SCOPE = 'obs';

const ACTIONS = {
  ...connection,
  ...status,
  ...scenes,
};

export default scopeActions(SCOPE, ACTIONS) as ScopedActions;
