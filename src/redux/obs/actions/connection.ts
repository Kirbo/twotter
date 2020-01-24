import { ReduxActionUpdate } from 'twitcher';

import ACTION_TYPES from '../actionTypes';
import {
  ConnectionState,
  connectionStatus,
} from '..';

export const updateConnectionState = (connection: ConnectionState): ReduxActionUpdate => ({
  type: ACTION_TYPES.CONNECTION_STATE,
  payload: { connection },
});

export const requestConnect = (): ReduxActionUpdate => ({
  type: ACTION_TYPES.REQUEST_CONNECT,
  payload: { connection: { status: connectionStatus.CONNECTING } }
});

export const requestDisconnect = (): ReduxActionUpdate => ({
  type: ACTION_TYPES.REQUEST_DISCONNECT,
  payload: { connection: { status: connectionStatus.DISCONNECTING } }
});
