import { select } from 'redux-saga/effects';

import storage from '../../main/src/Storage';
import { SCOPE } from './actionTypes';

export function* storageSave() {
  const store = yield select();
  storage.set(SCOPE, store[SCOPE]);
}
