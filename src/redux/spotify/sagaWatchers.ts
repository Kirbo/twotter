import moment from 'moment';
import { call, delay, select, take } from 'redux-saga/effects';
import { RootState } from 'twotter';
import { SpotifySetting } from '.';
import { requestSpotifyRefreshToken } from '../../main/src/Auth/Spotify';
import { SCOPE_DELIMITER, takex } from '../helper';
import { updatePowerStates } from '../powerState';
import ACTION_TYPES, { SCOPE } from './actionTypes';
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
    yield take(ACTION_TYPES.SONG_CHANGED);
    yield delay(100);
    yield call(songChangedWebhook);
  }
}

export function* refreshTokenInterval() {
  while (true) {
    const state: RootState = yield select();
    const { spotify } = state;
    spotify.tokens.forEach((instance: SpotifySetting) => {
      if (
        moment(instance.expires) < moment().add({ minutes: 59, seconds: 5 })
      ) {
        requestSpotifyRefreshToken(instance);
      }
    });
    spotify.tokens.forEach((instance: SpotifySetting) => {
      updateNowPlaying(state, instance);
    });
    yield delay(60 * 1000);
  }
}

export function* watchNowPlaying() {
  while (true) {
    const state = yield select();
    const { powerState, spotify } = state;
    if (updatePowerStates(powerState)) {
      spotify.tokens.forEach((instance: SpotifySetting) =>
        updateNowPlaying(state, instance)
      );
    }
    yield delay(spotify.interval * 1000);
  }
}
