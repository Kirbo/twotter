import { all } from 'redux-saga/effects';

import {
  watchConnect,
  watchDisconnect,
  watchRequestScenes,
  watchSwitchScene,
  watchRequestStreamingStatus,
} from './obs/sagaWatchers';

import { watchPowerState } from './powerState/sagaWatchers';

import {
  watchSettings as watchDiscordSettings,
  // refreshTokenInterval as refreshTokenIntervalDiscord,
} from './discord/sagaWatchers';

import {
  watchSettings as watchSpotifySettings,
  refreshTokenInterval as refreshTokenIntervalSpotify,
  watchNowPlaying,
} from './spotify/sagaWatchers';

import {
  watchSettings as watchTwitchSettings,
  refreshTokenInterval as refreshTokenIntervalTwitch,
  watchSceneChanges,
} from './twitch/sagaWatchers';

import { watchSettings } from './settings/sagaWatchers';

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

    watchPowerState(),

    // refreshTokenIntervalDiscord(),
    refreshTokenIntervalSpotify(),
    refreshTokenIntervalTwitch(),

    watchSceneChanges(),

    watchNowPlaying(),
  ]);
}
