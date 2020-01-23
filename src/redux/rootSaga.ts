import { all } from 'redux-saga/effects';

import {
  watchConnect,
  watchDisconnect,
  watchConnectionSetState,
} from './connection/sagas';

export default function* root() {
  yield all([
    watchConnect(),
    watchDisconnect(),
    watchConnectionSetState(),
  ]);
}
