import { call, delay, select } from 'redux-saga/effects';
import { requestSpotifyRefreshToken } from '../../main/src/Auth/Spotify';
import { SCOPE_DELIMITER, takex } from '../helper';
import { connectionStatus } from '../obs';
import { updatePowerStates } from '../powerState';
import { SCOPE } from './actionTypes';
import { songChangedWebhook, storageSave, updateNowPlaying } from './sagas';

export function* watchSettings() {
  while (true) {
    const scope = `${SCOPE}${SCOPE_DELIMITER}`;
    yield takex(`^${scope}.*-AUTHENTICATION`);
    yield call(storageSave);
  }
}

export function* watchSongChanged() {
  while (true) {
    const scope = `${SCOPE}${SCOPE_DELIMITER}`;
    yield takex(`^${scope}SONG-CHANGED`);
    yield call(songChangedWebhook);
  }
}

export function* refreshTokenInterval() {
  while (true) {
    const { spotify } = yield select();
    spotify.tokens.forEach(requestSpotifyRefreshToken);
    yield delay(10 * 60 * 1000);
  }
}

export function* watchNowPlaying() {
  while (true) {
    const { powerState, spotify, obs } = yield select();
    if (updatePowerStates(powerState)) {
      spotify.tokens.forEach(updateNowPlaying);
      if (obs.connection.status === connectionStatus.CONNECTED) {
      }
    }
    yield delay(spotify.interval * 1000);
  }
}
