import { select } from 'redux-saga/effects';

import Storage from '../../main/src/Storage';
import { SCOPE } from './actionTypes';

export function* storageSave() {
  const store = yield select();
  Storage.set(SCOPE, store[SCOPE]);
}
