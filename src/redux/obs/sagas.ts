import axios from 'axios'
import OBSWebSocket from 'obs-websocket-js'
import { put, select } from 'redux-saga/effects'
import { RootState } from 'twotter'
import { connectionStatus, recordingStatus, streamingStatus } from '.'
import log from '../../main/src/Logger'
import store from '../storeMain'
import { WebhookHooks } from '../webhook'
import * as connection from './actions/connection'
import * as scenes from './actions/scenes'
import * as status from './actions/status'

const obs = new OBSWebSocket()

export function* requestConnect() {
  const { settings } = yield select()

  obs
    // Connection events
    .on('ConnectionClosed', () =>
      store.dispatch(
        connection.updateConnectionState({
          status: connectionStatus.DISCONNECTED,
        })
      )
    )

    // Status events - streaming
    .on('StreamStarting', () =>
      store.dispatch(
        status.updateStreaming({ status: streamingStatus.STARTING })
      )
    )
    .on('StreamStarted', () =>
      store.dispatch(
        status.updateStreaming({ status: streamingStatus.STARTED })
      )
    )
    .on('StreamStopping', () =>
      store.dispatch(
        status.updateStreaming({ status: streamingStatus.STOPPING })
      )
    )
    .on('StreamStopped', () =>
      store.dispatch(
        status.updateStreaming({ status: streamingStatus.STOPPED })
      )
    )
    .on('StreamStatus', data => {
      console.log('data', data)
      return updateStream(data)
    })

    // Status events - recording
    .on('RecordingStarting', () =>
      store.dispatch(
        status.updateRecording({ status: recordingStatus.STARTING })
      )
    )
    .on('RecordingStarted', () =>
      store.dispatch(
        status.updateRecording({ status: recordingStatus.STARTED })
      )
    )
    .on('RecordingStopping', () =>
      store.dispatch(
        status.updateRecording({ status: recordingStatus.STOPPING })
      )
    )
    .on('RecordingStopped', () =>
      store.dispatch(
        status.updateRecording({ status: recordingStatus.STOPPED })
      )
    )
    .on('RecordingPaused', () =>
      store.dispatch(status.updateRecording({ status: recordingStatus.PAUSED }))
    )
    .on('RecordingResumed', () =>
      store.dispatch(
        status.updateRecording({ status: recordingStatus.RESUMED })
      )
    )

    // Scenes events
    .on('SwitchScenes', (data: any) =>
      store.dispatch(scenes.updateCurrentScene(data.sceneName))
    )
    .on('ScenesChanged', () => store.dispatch(scenes.requestScenes()))
    .on('SceneCollectionChanged', () => store.dispatch(scenes.requestScenes()))
    .on('SceneCollectionListChanged', () =>
      store.dispatch(scenes.requestScenes())
    )

  obs
    .connect({
      address: `${settings.server.host}:${settings.server.port}`,
      password: settings.server.password,
    })
    .then(() => {
      store.dispatch(status.requestStreamingStatus())
      store.dispatch(
        connection.updateConnectionState({ status: connectionStatus.CONNECTED })
      )
      store.dispatch(scenes.requestScenes())
    })
    .catch(error => {
      log.error('error', error)
      store.dispatch(
        connection.updateConnectionState({ status: connectionStatus.ERROR })
      )
    })
}

const updateStream = (data: any) => {
  const {
    previewOnly,
    replayBufferActive,
    fps,
    strain,
    averageFrameTime,
    cpuUsage,
    memoryUsage,
    bytesPerSec,
    kbitsPerSec,
    freeDiskSpace,
    numDroppedFrames,
    numTotalFrames,
    outputSkippedFrames,
    outputTotalFrames,
    renderMissedFrames,
    renderTotalFrames,
  }: any = data

  store.dispatch(
    status.updateStats({
      previewOnly,
      replayBufferActive,
      fps,
      strain,
      averageFrameTime,
      cpuUsage,
      memoryUsage,
      bytesPerSec,
      kbitsPerSec,
      freeDiskSpace,
      numDroppedFrames,
      numTotalFrames,
      outputSkippedFrames,
      outputTotalFrames,
      renderMissedFrames,
      renderTotalFrames,
    })
  )
}

export function* requestDisconnect() {
  obs.disconnect()
  yield put(
    connection.updateConnectionState({ status: connectionStatus.DISCONNECTED })
  )
}

export function requestScenes() {
  obs.sendCallback('GetSceneList', (error, data: any) => {
    if (error) {
      log.error('error', error)
      return
    }

    store.dispatch(scenes.updateCurrentScene(data.currentScene))
    store.dispatch(scenes.updateScenes(data.scenes))
  })
}

export function requestAddNowPlayingToObs() {
  const payload = {
    source: 'Now Playinggg',
    url: 'http://localhost/overlay#/now-playing?tokenId=574ea386-0250-45e2-83a2-94963ae604b7&name=true&tracking=true&progress=true&interval=1',
    css: 'body { background-color: transparent; margin: 0px auto; overflow: hidden; }',
    width: 500,
    height: 56,
    render: true,
  }

  obs.sendCallback(
    'SetBrowserSourceProperties',
    payload,
    (error, data: any) => {
      if (error) {
        log.error('error', error)
        return
      }

      console.log('data', data)
    }
  )
}

export function requestStreamingStatus() {
  obs.sendCallback('GetStreamingStatus', (error, data: any) => {
    if (error) {
      log.error('error', error)
      return
    }

    const {
      streaming,
      recording,
      recordingPaused,
      streamTimecode = '00:00:00.000',
      recTimecode = '00:00:00.000',
    } = data

    const getRecordingStatus = () => {
      if (recordingPaused) {
        return recordingStatus.PAUSED
      } else if (recording) {
        return recordingStatus.STARTED
      }

      return recordingStatus.STOPPED
    }

    const newRecordingStatus = {
      status: getRecordingStatus(),
      timecode: recTimecode,
    }

    const newStreamingStatus = {
      status: streaming ? streamingStatus.STARTED : streamingStatus.STOPPED,
      timecode: streamTimecode,
    }

    const { obs: oobs }: RootState = store.getState()

    if (JSON.stringify(oobs.recording) !== JSON.stringify(newRecordingStatus)) {
      store.dispatch(status.updateRecording(newRecordingStatus))
    }
    if (JSON.stringify(oobs.streaming) !== JSON.stringify(newStreamingStatus)) {
      store.dispatch(status.updateStreaming(newStreamingStatus))
    }
  })
}

export function requestSwitchScene(sceneName: string) {
  obs.sendCallback(
    'SetCurrentScene',
    { 'scene-name': sceneName },
    (error, data: any) => {
      if (error) {
        log.error('error', error)
        return
      }
    }
  )
}

export function* streamingStatusWebhook() {
  const state: RootState = yield select()
  const { webhook: webhooksData, settings } = state
  const { webhooks } = webhooksData
  const { currentScene, streaming } = state.obs

  if (
    state.obs.connection.status === connectionStatus.CONNECTED &&
    [streamingStatus.STARTING].includes(streaming.status)
  ) {
    webhooks.forEach(webhook => {
      if (webhook.hooks?.includes(WebhookHooks.SCENES)) {
        const scene = settings.scenes.find(
          ({ sceneName }) => sceneName === currentScene
        )

        const content = scene
          ? `Stream starting, going to play ${scene.category}\nhttps://twitch.tv/kirbowned`
          : `Stream starting\nhttps://twitch.tv/kirbowned`

        axios.post(webhook.url, {
          content,
        })

        // console.log('content', content);
      }
    })
  }
}

export function* switchingSceneWebhook() {
  const state: RootState = yield select()
  const { webhook: webhooksData, settings } = state
  const { webhooks } = webhooksData
  const { currentScene, streaming } = state.obs

  if (
    state.obs.connection.status === connectionStatus.CONNECTED &&
    [streamingStatus.STARTED].includes(streaming.status)
  ) {
    webhooks.forEach(webhook => {
      if (webhook.hooks?.includes(WebhookHooks.SCENES)) {
        const scene = settings.scenes.find(
          ({ sceneName }) => sceneName === currentScene
        )

        if (scene) {
          const content = `Going to play ${scene.category} <https://twitch.tv/kirbowned>`

          axios.post(webhook.url, {
            content,
          })

          // console.log('content', content);
        }
      }
    })
  }
}
