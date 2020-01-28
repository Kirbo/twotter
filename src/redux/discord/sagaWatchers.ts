import { call, delay, select } from 'redux-saga/effects';

import { SCOPE_DELIMITER, takex } from '../helper';
import { SCOPE } from './actionTypes';
import { storageSave } from './sagas';
import { requestDiscordRefreshToken } from '../../main/src/Auth/Discord';

export function* watchSettings() {
  while (true) {
    const scope = `${SCOPE}${SCOPE_DELIMITER}`
    yield takex(`^${scope}.*-AUTHENTICATION`);
    yield call(storageSave);
  }
}

export function* refreshTokenInterval() {
  while (true) {
    const { discord } = yield select();
    discord.tokens.forEach(requestDiscordRefreshToken);
    yield delay(30 * 60 * 1000);
  }
}
