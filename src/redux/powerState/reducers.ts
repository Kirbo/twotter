import { ReduxActionUpdate } from 'twotter';

import ACTION_TYPES from './actionTypes';
import initialState from './initialState';
import { PowerState } from '.';

export default (
  state: PowerState = initialState,
  action: ReduxActionUpdate
) => {
  const { type, payload } = action;

  const types = {
    [ACTION_TYPES.INITIAL]: (): PowerState => payload.newStatus,
    [ACTION_TYPES.POWER_STATE]: (): PowerState => payload.newStatus,
  };

  return (types[type] ? types[type]() : state) as PowerState;
};
