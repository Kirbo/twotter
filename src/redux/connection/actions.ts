import { ReduxAction } from 'twitcher';

import ACTION_TYPES from './actionTypes';
import { ConnectionState, status } from '.';

export const updateConnectionState = (newStatus: ConnectionState = status.INITIAL): ReduxAction => ({
  type: ACTION_TYPES.CONNECTION_STATE,
  payload: { newStatus },
});

export const requestConnect = (newStatus: ConnectionState = status.CONNECTING ): ReduxAction => ({
  type: ACTION_TYPES.CONNECT,
  payload: { newStatus },
});

export const requestDisconnect = (newStatus: ConnectionState = status.DISCONNECTING): ReduxAction => ({
  type: ACTION_TYPES.DISCONNECT,
  payload: { newStatus },
});

