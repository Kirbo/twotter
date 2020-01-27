import { ScopedActions } from 'twotter';

import { scopeActions } from '../helper';

const SCOPE = 'discord';

const ACTIONS = {
  CREATE_SETTING: 'CREATE_SETTING',
  DELETE_SETTING: 'DELETE_SETTING',
};

export default scopeActions(SCOPE, ACTIONS) as ScopedActions;
