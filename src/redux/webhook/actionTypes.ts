import { ScopedActions } from 'twotter';
import { scopeActions } from '../helper';

export const SCOPE = 'webhook';

const ACTIONS = {
  INITIAL: 'INITIAL',
  ADD_WEBHOOK: 'ADD-WEBHOOK',
  UPDATE_WEBHOOK: 'UPDATE-WEBHOOK',
  REMOVE_WEBHOOK: 'REMOVE-WEBHOOK',
};

export default scopeActions(SCOPE, ACTIONS) as ScopedActions;
