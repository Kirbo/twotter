import { ReduxAction } from 'twitcher';

import ACTION_TYPES from '../actionTypes';
import {
  ConnectionState,
  connectionStatus,
} from '..';

export const updateConnectionState = (newStatus: ConnectionState = connectionStatus.INITIAL): ReduxAction => ({
  type: ACTION_TYPES.CONNECTION_STATE,
  payload: { newStatus },
});

export const requestConnect = (newStatus: ConnectionState = connectionStatus.CONNECTING): ReduxAction => ({
  type: ACTION_TYPES.CONNECT,
  payload: { newStatus },
});

export const requestDisconnect = (newStatus: ConnectionState = connectionStatus.DISCONNECTING): ReduxAction => ({
  type: ACTION_TYPES.DISCONNECT,
  payload: { newStatus },
});
