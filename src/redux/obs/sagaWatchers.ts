import { call, delay, select, take } from 'redux-saga/effects'
import log from '../../main/src/Logger'
import { connectionStatus } from '.'
import ACTION_TYPES from './actionTypes/index'
import {
  callToggleAfkGroupVisibility,
  requestConnect,
  requestDisconnect,
  requestScenes,
  requestStreamingStatus,
  requestSwitchScene,
  streamingStatusWebhook,
  switchingSceneWebhook,
} from './sagas'

export function* watchConnect() {
  while (true) {
    yield take(ACTION_TYPES.REQUEST_CONNECT)
    yield delay(100)
    yield call(requestConnect)
  }
}

export function* watchDisconnect() {
  while (true) {
    yield take(ACTION_TYPES.REQUEST_DISCONNECT)
    yield delay(100)
    yield call(requestDisconnect)
  }
}

export function* watchStreaming() {
  while (true) {
    yield take(ACTION_TYPES.STREAMING)
    yield delay(100)
    yield call(streamingStatusWebhook)
  }
}

export function* watchRequestScenes() {
  while (true) {
    yield take(ACTION_TYPES.REQUEST_SCENES)
    yield delay(100)
    yield call(requestScenes)
  }
}

export function* watchRequestStreamingStatus() {
  while (true) {
    const { obs } = yield select()
    if (obs.connection.status === connectionStatus.CONNECTED) {
      yield call(requestStreamingStatus)
    }
    yield delay(1000)
  }
}

export function* watchSwitchScene() {
  while (true) {
    const { payload } = yield take(ACTION_TYPES.SWITCH_SCENE)
    const sceneName = payload.currentScene
    yield delay(100)
    yield call(requestSwitchScene, sceneName)
  }
}

export function* watchUpdateCurrentScene() {
  while (true) {
    const { obs } = yield select()
    const { payload } = yield take(ACTION_TYPES.CURRENT_SCENE)
    yield delay(100)

    if (payload.currentScene !== obs.currentScene) {
      yield call(switchingSceneWebhook)
    }
  }
}

export function* tryToReconnect() {
  while (true) {
    yield delay(5 * 1000)
    const { obs } = yield select()
    if (
      ![
        connectionStatus.CONNECTED,
        connectionStatus.CONNECTING,
        connectionStatus.DISCONNECTING,
      ].includes(obs.connection.status)
    ) {
      yield call(requestConnect)
    }
  }
}

export function* toggleAfkGroupVisibility() {
  while (true) {
    const { payload } = yield take(ACTION_TYPES.CHANGE_AFK_GROUP_VISIBILITY)
    yield call(callToggleAfkGroupVisibility, payload.visible)
  }
}
