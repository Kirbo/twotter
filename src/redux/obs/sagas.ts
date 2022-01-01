import axios from 'axios'
import OBSWebSocket from 'obs-websocket-js'
import { delay, put, select } from 'redux-saga/effects'
import { RootState } from 'twotter'
import { connectionStatus, recordingStatus, streamingStatus } from '.'
import { resolveMessage } from '../../helpers/message'
import log from '../../main/src/Logger'
import store from '../storeMain'
import { WebhookHook, WebhookHooks } from '../webhook'
import * as connection from './actions/connection'
import * as scenes from './actions/scenes'
import * as status from './actions/status'

const obs = new OBSWebSocket()

export function* requestConnect() {
  const { settings } = yield select()
  yield delay(100)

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
    .on('StreamStatus', data => updateStream(data))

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
    .on('SwitchScenes', (data: any) => {
      store.dispatch(scenes.updateCurrentScene(data.sceneName))
    })

    // Source / Scene changes
    .on('SceneItemAdded', () => store.dispatch(scenes.requestScenes()))
    .on('SceneItemRemoved', () => store.dispatch(scenes.requestScenes()))
    .on('SceneItemVisibilityChanged', () =>
      store.dispatch(scenes.requestScenes())
    )
    .on('SceneItemTransformChanged', () =>
      store.dispatch(scenes.requestScenes())
    )
    .on('SourceOrderChanged', () => store.dispatch(scenes.requestScenes()))
    .on('SourceFiltersReordered', () => store.dispatch(scenes.requestScenes()))
    .on('SourceFilterVisibilityChanged', () =>
      store.dispatch(scenes.requestScenes())
    )
    .on('SourceFilterRemoved', () => store.dispatch(scenes.requestScenes()))
    .on('SourceFilterAdded', () => store.dispatch(scenes.requestScenes()))
    .on('SourceRenamed', () => store.dispatch(scenes.requestScenes()))
    .on('SourceCreated', () => store.dispatch(scenes.requestScenes()))
    .on('SourceDestroyed', () => store.dispatch(scenes.requestScenes()))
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

    const { obs } = store.getState()
    if (obs.currentScene !== data.currentScene) {
      store.dispatch(scenes.updateCurrentScene(data.currentScene))
    }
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
  const { webhook: webhooksData, settings, twitch } = state
  const { webhooks, messages } = webhooksData
  const { currentScene, streaming } = state.obs

  const webhookStatuses = {
    [streamingStatus.STARTING]: WebhookHooks.STREAM_STARTING,
    // [streamingStatus.STOPPED]: WebhookHooks.STREAM_STOPPED,
  } as {
    [key: string]: WebhookHook
  }

  if (
    state.obs.connection.status === connectionStatus.CONNECTED &&
    Object.keys(webhookStatuses).includes(streaming.status)
  ) {
    webhooks.forEach(webhook => {
      if (webhook.hooks?.includes(webhookStatuses[streaming.status])) {
        const scene = settings.scenes.find(
          ({ sceneName }) => sceneName === currentScene
        )

        const message = messages?.find(
          ({ id, hook }) =>
            hook === webhookStatuses[streaming.status] &&
            webhook.messageIds?.includes(id)
        )

        const accounts = twitch.tokens.filter(({ id }) =>
          webhook.twitchIds?.includes(id)
        )

        if (message && scene && accounts) {
          accounts.forEach(account => {
            const content = resolveMessage(message, scene, account)

            axios.post(webhook.url, {
              content,
            })
          })
        }
      }
    })
  }
}

export function* switchingSceneWebhook() {
  const state: RootState = yield select()
  const { webhook: webhooksData, settings, twitch } = state
  const { messages, webhooks } = webhooksData
  const { currentScene, streaming } = state.obs

  if (
    state.obs.connection.status === connectionStatus.CONNECTED &&
    [streamingStatus.STARTED].includes(streaming.status)
  ) {
    webhooks.forEach(webhook => {
      if (webhook.hooks?.includes(WebhookHooks.SCENE_CHANGE)) {
        const scene = settings.scenes.find(
          ({ sceneName }) => sceneName === currentScene
        )

        const message = messages?.find(
          ({ id, hook }) =>
            hook === WebhookHooks.SCENE_CHANGE &&
            webhook.messageIds?.includes(id)
        )

        const accounts = twitch.tokens.filter(({ id }) =>
          webhook.twitchIds?.includes(id)
        )

        if (message && scene && accounts) {
          accounts.forEach(account => {
            const content = resolveMessage(message, scene, account)

            axios.post(webhook.url, {
              content,
            })
          })
        }
      }
    })
  }
}

export function* callToggleAfkGroupVisibility(visible: boolean) {
  const state: RootState = yield select()

  state.obs.scenes.forEach(scene => {
    if (scene.sources.find(({ name }) => name === 'AFK')) {
      const payload = {
        'scene-name': scene.name,
        item: 'AFK',
        visible,
        bounds: {},
        scale: {},
        crop: {},
        position: {},
      }

      obs.sendCallback(
        'SetSceneItemProperties',
        payload,
        (error, data: any) => {
          if (error) {
            log.error('error', error)
            return
          }

          store.dispatch(scenes.updateScenes(data.scenes))
        }
      )
    }
  })
}
