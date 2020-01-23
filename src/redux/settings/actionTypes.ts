import { ScopedActions } from 'twitcher';

import { scopeActions } from '../helper';

const SCOPE = 'settings';

const ACTIONS = {
  SAVE_SERVER: 'SAVE_SERVER',
  CREATE_SETTING: 'CREATE_SETTING',
  DELETE_SETTING: 'DELETE_SETTING',
};

export default scopeActions(SCOPE, ACTIONS) as ScopedActions;
