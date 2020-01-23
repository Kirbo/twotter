import { put, select } from 'redux-saga/effects';

import OBSWebSocket from 'obs-websocket-js';

import * as connection from './actions/connection';
import * as status from './actions/status';
import * as scenes from './actions/scenes';

import { connectionStatus, streamingStatus, recordingStatus } from '.';
import store from '../storeMain';

const obs = new OBSWebSocket();

export function* requestConnect() {
  const { settings } = yield select();

  obs
    // Connection events
    .on('ConnectionClosed', () => store.dispatch(connection.updateConnectionState(connectionStatus.DISCONNECTED)))

    // Status events - streaming
    .on('StreamStarting', () => store.dispatch(status.streaming(streamingStatus.STARTING)))
    .on('StreamStarted', () => store.dispatch(status.streaming(streamingStatus.STARTED)))
    .on('StreamStopping', () => store.dispatch(status.streaming(streamingStatus.STOPPING)))
    .on('StreamStopped', () => store.dispatch(status.streaming(streamingStatus.STOPPED)))

    // Status events - recording
    .on('RecordingStarting', () => store.dispatch(status.recording(recordingStatus.STARTING)))
    .on('RecordingStarted', () => store.dispatch(status.recording(recordingStatus.STARTED)))
    .on('RecordingStopping', () => store.dispatch(status.recording(recordingStatus.STOPPING)))
    .on('RecordingStopped', () => store.dispatch(status.recording(recordingStatus.STOPPED)))
    .on('RecordingPaused', () => store.dispatch(status.recording(recordingStatus.PAUSED)))
    .on('RecordingResumed', () => store.dispatch(status.recording(recordingStatus.RESUMED)))

    // Scenes events
    .on('SwitchScenes', (data: any) => store.dispatch(scenes.updateCurrentScene(data.sceneName)))
    ;

  obs
    .connect({ address: `${settings.server.host}:${settings.server.port}`, password: settings.server.password })
    .then(() => {
      store.dispatch(connection.updateConnectionState(connectionStatus.CONNECTED));
      store.dispatch(scenes.requestScenes());
    })
    .catch((error) => {
      console.error('error', error);
      store.dispatch(connection.updateConnectionState(connectionStatus.ERROR));
    });
}

export function* requestDisconnect() {
  obs.disconnect();
  yield put(connection.updateConnectionState(connectionStatus.DISCONNECTED));
}

export function requestScenes() {
  obs.sendCallback('GetSceneList', (error, data: any) => {
    if (error) {
      console.error('error', error);
      return;
    }

    store.dispatch(scenes.updateCurrentScene(data.currentScene));
    store.dispatch(scenes.updateScenes(data.scenes));
  });
}


export function requestSwitchScene(sceneName: string) {
  obs.sendCallback('SetCurrentScene', { 'scene-name': sceneName }, (error, data: any) => {
    if (error) {
      console.error('error', error);
      return;
    }
  });
}
