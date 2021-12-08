import { call, delay, select, take } from 'redux-saga/effects';

import { SCOPE_DELIMITER, takex } from '../helper';
import ACTION_TYPES from '../obs/actionTypes/index';
import { SCOPE } from './actionTypes';
import { storageSave, requestUpdateCategory } from './sagas';
import { requestTwitchRefreshToken } from '../../main/src/Auth/Twitch';

export function* watchSettings() {
  while (true) {
    const scope = `${SCOPE}${SCOPE_DELIMITER}`;
    yield takex(`^${scope}.*-AUTHENTICATION`);
    yield call(storageSave);
  }
}

export function* refreshTokenInterval() {
  while (true) {
    const { twitch } = yield select();
    twitch.tokens.forEach(requestTwitchRefreshToken);
    yield delay(10 * 60 * 1000);
  }
}

export function* watchSceneChanges() {
  while (true) {
    const { payload } = yield take([ACTION_TYPES.CURRENT_SCENE]);
    yield delay(100);
    yield call(requestUpdateCategory, payload.currentScene);
  }
}
