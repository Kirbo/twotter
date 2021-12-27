import { all } from 'redux-saga/effects'
import { watchSettings as watchDiscordSettings } from './discord/sagaWatchers'
import { requestConnect } from './obs/sagas'
import {
  toggleAfkGroupVisibility,
  tryToReconnect,
  watchConnect,
  watchDisconnect,
  watchRequestScenes,
  watchRequestStreamingStatus,
  watchStreaming,
  watchSwitchScene,
  watchUpdateCurrentScene,
} from './obs/sagaWatchers'
import { watchIdleTime, watchPowerState } from './powerState/sagaWatchers'
import { watchSettings } from './settings/sagaWatchers'
import {
  refreshTokenInterval as refreshTokenIntervalSpotify,
  watchNowPlaying,
  watchSettings as watchSpotifySettings,
  watchSongChanged,
} from './spotify/sagaWatchers'
import {
  refreshTokenInterval as refreshTokenIntervalTwitch,
  watchSceneChanges,
  watchSettings as watchTwitchSettings,
} from './twitch/sagaWatchers'
import { watchSettings as watchWebhookSettings } from './webhook/sagaWatchers'

export default function* root() {
  yield all([
    watchConnect(),
    watchDisconnect(),
    watchRequestScenes(),
    watchSwitchScene(),
    watchRequestStreamingStatus(),

    watchSettings(),
    watchDiscordSettings(),
    watchSpotifySettings(),
    watchTwitchSettings(),
    watchWebhookSettings(),

    watchPowerState(),
    watchIdleTime(),

    // refreshTokenIntervalDiscord(),
    refreshTokenIntervalSpotify(),
    refreshTokenIntervalTwitch(),

    watchSceneChanges(),
    watchUpdateCurrentScene(),

    watchNowPlaying(),
    watchSongChanged(),

    watchStreaming(),

    requestConnect(),
    tryToReconnect(),
    toggleAfkGroupVisibility(),
  ])
}
