import { ScopedActions } from 'twotter';

import { scopeActions } from '../helper';

export const SCOPE = 'spotify';

const ACTIONS = {
  ADD_AUTHENTICATION: 'ADD-AUTHENTICATION',
  REMOVE_AUTHENTICATION: 'REMOVE-AUTHENTICATION',
  RENAME_AUTHENTICATION: 'RENAME-AUTHENTICATION',
  REFRESH_AUTHENTICATION: 'REFRESH-AUTHENTICATION',
  NOW_PLAYING: 'NOW-PLAYING',
  SET_INTERVAL: 'SET-INTERVAL',
};

export default scopeActions(SCOPE, ACTIONS) as ScopedActions;
