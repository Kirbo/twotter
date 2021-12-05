import { all } from 'redux-saga/effects';
import { watchSettings as watchDiscordSettings } from './discord/sagaWatchers';
import {
  watchConnect,
  watchDisconnect,
  watchRequestScenes,
  watchRequestStreamingStatus,
  watchSwitchScene,
} from './obs/sagaWatchers';
import { watchPowerState } from './powerState/sagaWatchers';
import { watchSettings } from './settings/sagaWatchers';
import {
  refreshTokenInterval as refreshTokenIntervalSpotify,
  watchNowPlaying,
  watchSettings as watchSpotifySettings,
  watchSongChanged,
} from './spotify/sagaWatchers';
import {
  refreshTokenInterval as refreshTokenIntervalTwitch,
  watchSceneChanges,
  watchSettings as watchTwitchSettings,
} from './twitch/sagaWatchers';
import { watchSettings as watchWebhookSettings } from './webhook/sagaWatchers';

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

    // refreshTokenIntervalDiscord(),
    refreshTokenIntervalSpotify(),
    refreshTokenIntervalTwitch(),

    watchSceneChanges(),

    watchNowPlaying(),
    watchSongChanged(),
  ]);
}
