import { call, delay, select, take } from 'redux-saga/effects';
import { connectionStatus } from '.';
import ACTION_TYPES from './actionTypes/index';
import {
  requestConnect,
  requestDisconnect,
  requestScenes,
  requestStreamingStatus,
  requestSwitchScene,
  streamingStatusWebhook,
  switchingSceneWebhook,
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

export function* watchStreaming() {
  while (true) {
    yield take(ACTION_TYPES.STREAMING);
    yield delay(100);
    yield call(streamingStatusWebhook);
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
    yield call(switchingSceneWebhook);
  }
}
