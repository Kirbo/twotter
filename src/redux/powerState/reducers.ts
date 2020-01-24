import { ReduxActionUpdate } from 'twitcher';

import { ACTION_TYPES } from './actions';
import initialState from './initialState';
import { PowerState } from '.';

export default (state: PowerState = initialState, action: ReduxActionUpdate) => {
  const { type, payload } = action;

  const types = {
    [ACTION_TYPES.POWER_STATE]: (): PowerState => payload.newStatus,
  };

  return (types[type] ? types[type]() : state) as PowerState;
};
