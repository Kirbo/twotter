import { call, delay, select } from 'redux-saga/effects';

import { SCOPE_DELIMITER, takex } from '../helper';
import { SCOPE } from './actionTypes';
import { storageSave, updateNowPlaying } from './sagas';
import { requestSpotifyRefreshToken } from '../../main/src/Auth/Spotify';
import { updatePowerStates } from '../powerState';
// import { connectionStatus } from '../obs';

export function* watchSettings() {
  while (true) {
    const scope = `${SCOPE}${SCOPE_DELIMITER}`
    yield takex(`^${scope}.*-AUTHENTICATION`);
    yield call(storageSave);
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
    const { powerState, spotify /*, obs*/ } = yield select();
    if (updatePowerStates(powerState)) {
      // if (obs.connection.status === connectionStatus.CONNECTED) {
      spotify.tokens.forEach(updateNowPlaying);
      // }
    }
    yield delay(spotify.interval * 1000);
  }
}
