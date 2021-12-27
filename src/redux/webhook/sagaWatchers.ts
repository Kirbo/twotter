import { call } from 'redux-saga/effects'
import { SCOPE_DELIMITER, takex } from '../helper'
import { SCOPE } from './actionTypes'
import { storageSave } from './sagas'

export function* watchSettings() {
  while (true) {
    const scope = `${SCOPE}${SCOPE_DELIMITER}`
    yield takex(`^${scope}.*-(WEBHOOK|MESSAGE)`)
    yield call(storageSave)
  }
}
