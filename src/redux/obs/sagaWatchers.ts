import { take, call, delay, select } from 'redux-saga/effects';

import ACTION_TYPES from './actionTypes/index';
import { connectionStatus } from '.';

import {
  requestConnect,
  requestDisconnect,
  requestScenes,
  requestSwitchScene,
  requestStreamingStatus,
} from './sagas';


export function* watchConnect() {
  while (true) {
    yield take(ACTION_TYPES.REQUEST_CONNECT);
    yield delay(100);
    yield call(requestConnect);
  }
}

export function* watchDisconnect() {
  while (true) {
    yield take(ACTION_TYPES.REQUEST_DISCONNECT);
    yield delay(100);
    yield call(requestDisconnect);
  }
}

export function* watchRequestScenes() {
  while (true) {
    yield take(ACTION_TYPES.REQUEST_SCENES);
    yield delay(100);
    yield call(requestScenes);
  }
}

export function* watchRequestStreamingStatus() {
  while (true) {
    const { obs } = yield select();
    if (obs.connection.status === connectionStatus.CONNECTED) {
      yield call(requestStreamingStatus);
    }
    yield delay(1000);
  }
}

export function* watchSwitchScene() {
  while (true) {
    const { payload } = yield take(ACTION_TYPES.SWITCH_SCENE);
    const sceneName = payload.updated.obs.currentScene;
    yield delay(100);
    yield call(requestSwitchScene, sceneName);
  }
}
