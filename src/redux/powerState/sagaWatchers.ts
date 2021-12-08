import { call, delay, take } from 'redux-saga/effects';
import ACTION_TYPES from './actionTypes';
import { refreshTokens } from './sagas';

export function* watchPowerState() {
  while (true) {
    yield take(ACTION_TYPES.POWER_STATE);
    yield delay(100);
    yield call(refreshTokens);
  }
}
