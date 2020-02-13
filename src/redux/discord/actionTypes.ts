import { ScopedActions } from 'twotter';

import { scopeActions } from '../helper';

export const SCOPE = 'discord';

const ACTIONS = {
  INITIAL: 'INITIAL',
  ADD_AUTHENTICATION: 'ADD-AUTHENTICATION',
  REMOVE_AUTHENTICATION: 'REMOVE-AUTHENTICATION',
  RENAME_AUTHENTICATION: 'RENAME-AUTHENTICATION',
  REFRESH_AUTHENTICATION: 'REFRESH-AUTHENTICATION',
};

export default scopeActions(SCOPE, ACTIONS) as ScopedActions;
