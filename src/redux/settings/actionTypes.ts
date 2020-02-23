import { ScopedActions } from 'twotter';

import { scopeActions } from '../helper';

export const SCOPE = 'settings';

const ACTIONS = {
  INITIAL: 'INITIAL',
  SAVE_SERVER: 'SAVE_SERVER',
  ADD_SETTING: 'ADD-SETTING',
  REMOVE_SETTING: 'REMOVE-SETTING',
  SAVE_SETTING: 'SAVE-SETTING',
};

export default scopeActions(SCOPE, ACTIONS) as ScopedActions;
