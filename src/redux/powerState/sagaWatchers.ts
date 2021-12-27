import { powerMonitor } from 'electron'
import { call, delay, select, take } from 'redux-saga/effects'
import { Presence, updateIdleTime, updatePresence } from '.'
import { changeAfkGroupVisibility } from '../obs/actions/scenes'
import store from '../storeMain'
import ACTION_TYPES from './actionTypes'
import { refreshTokens } from './sagas'

export function* watchPowerState() {
  while (true) {
    yield take(ACTION_TYPES.POWER_STATE)
    yield delay(100)
    yield call(refreshTokens)
  }
}

export function* watchIdleTime() {
  while (true) {
    yield delay(1000)
    const { powerState, settings } = yield select()
    const idleTime = powerMonitor.getSystemIdleTime()

    if (
      idleTime >= settings.afk?.time ||
      (idleTime < settings.afk?.time &&
        idleTime !== 0 &&
        idleTime % 10 === 0) ||
      (idleTime === 0 && powerState.idleTime !== 0)
    ) {
      store.dispatch(updateIdleTime(idleTime))
    }

    if (
      idleTime >= settings.afk?.time &&
      powerState.presence !== Presence.IDLE
    ) {
      store.dispatch(updatePresence(Presence.IDLE))
      if (settings.afk?.toggleGroup) {
        store.dispatch(changeAfkGroupVisibility(true))
      }
    } else if (
      idleTime < settings.afk?.time &&
      powerState.presence === Presence.IDLE
    ) {
      store.dispatch(updatePresence(Presence.ACTIVE))
      if (settings.afk?.toggleGroup) {
        store.dispatch(changeAfkGroupVisibility(false))
      }
    }
  }
}
