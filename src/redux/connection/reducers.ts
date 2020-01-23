import { ReduxAction } from 'twitcher';

import ACTION_TYPES from './actionTypes';
import initialState from './initialState';
import { ConnectionState } from '.';

export default (state: ConnectionState = initialState, action: ReduxAction) => {
  const { type, payload } = action;

  const types = {
    [ACTION_TYPES.CONNECTION_STATE]: (): ConnectionState => {
      console.log('jeee payload', payload);
      return payload.newStatus;
    },
    [ACTION_TYPES.CONNECT]: (): ConnectionState => payload.newStatus,
    [ACTION_TYPES.DISCONNECT]: (): ConnectionState => payload.newStatus,
  };

  return (types[type] ? types[type]() : state) as ConnectionState;
};
