import { all } from 'redux-saga/effects';

import {
  watchConnect,
  watchDisconnect,
  watchRequestScenes,
  watchSwitchScene,
  watchRequestStreamingStatus,
} from './obs/sagaWatchers';

import { watchSettings as watchDiscordSettings } from './discord/sagaWatchers';
import { watchSettings } from './settings/sagaWatchers';
import { watchSettings as watchSpotifySettings } from './spotify/sagaWatchers';
import { watchSettings as watchTwitchSettings } from './twitch/sagaWatchers';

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
  ]);
}
