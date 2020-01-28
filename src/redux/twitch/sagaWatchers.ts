import { call, delay, select } from 'redux-saga/effects';

import { SCOPE_DELIMITER, takex } from '../helper';
import { SCOPE } from './actionTypes';
import { storageSave } from './sagas';
import { requestTwitchRefreshToken } from '../../main/src/Auth/Twitch';

export function* watchSettings() {
  while (true) {
    const scope = `${SCOPE}${SCOPE_DELIMITER}`
    yield takex(`^${scope}.*-AUTHENTICATION`);
    yield call(storageSave);
  }
}

export function* refreshTokenInterval() {
  while (true) {
    const { twitch } = yield select();
    twitch.tokens.forEach(requestTwitchRefreshToken);
    yield delay(30 * 60 * 1000);
  }
}
