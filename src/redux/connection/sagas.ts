import { take, call, select, put } from 'redux-saga/effects';

import OBSWebSocket from 'obs-websocket-js';

import * as actions from './actions';
import ACTION_TYPES from './actionTypes';
import { status, ConnectionState } from '.';
import { ReduxAction } from 'twitcher';

const obs = new OBSWebSocket();

function* connectionOpened() {
  yield put(actions.updateConnectionState(status.CONNECTED));
}

function* connectionError(error: any) {
  console.error('error', error);
  yield put(actions.updateConnectionState(status.ERROR));
}

function* connectionClosed() {
  yield put(actions.updateConnectionState(status.DISCONNECTED));
}

function* requestConnect() {
  // const { settings } = yield select();
  yield put(actions.updateConnectionState(status.CONNECTED));
  // obs
  //   .on('ConnectionClosed', () => {
  //     for (const word of connectionClosed()) {}
  //   })
  //   .on('SwitchScenes', (data) => {
  //     // console.log(`New Active Scene: ${data.sceneName}`);
  //     console.log('data', data);
  //   })
  //   ;

  // obs
  //   .connect({ address: `${settings.server.host}:${settings.server.port}`, password: settings.server.password })
  //   .then(() => {
  //     for (const word of connectionOpened()) {
  //       console.log(JSON.stringify(word));
  //     }
  //   }).catch((error) => {
  //     for (const word of connectionError(error)) {}
  //   });
}

function requestDisconnect() {
  obs.disconnect();
}

export function* watchConnect() {
  while (true) {
    yield take(ACTION_TYPES.CONNECT);
    yield call(requestConnect);
  }
}

export function* watchDisconnect() {
  while (true) {
    yield take(ACTION_TYPES.DISCONNECT);
    yield call(requestDisconnect);
  }
}

export function* watchConnectionSetState() {
  while (true) {
    const { payload } = yield take(ACTION_TYPES.CONNECTION_STATE);
    const { newStatus } = payload;
    console.log(`${ACTION_TYPES.CONNECTION_STATE} called`, payload, newStatus);
    yield put(actions.updateConnectionState(newStatus));
  }
}
