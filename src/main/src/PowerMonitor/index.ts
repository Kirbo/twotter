import { powerMonitor } from 'electron'
import {
  preventedPowerStates,
  status,
  updatePowerState,
} from '../../../redux/powerState'
import store from '../../../redux/storeMain'
import { startTimers, stopTimers } from '../timers'

export const watchPowerStates = () => {
  const updatePower = (powerState: status) => () => {
    store.dispatch(updatePowerState(powerState))
    if (preventedPowerStates(powerState)) {
      stopTimers()
    } else {
      startTimers(store)
    }
  }

  powerMonitor
    .on('suspend', updatePower(status.SUSPEND))
    .on('resume', updatePower(status.RESUME))
    .on('on-ac', updatePower(status.ON_AC))
    .on('on-battery', updatePower(status.ON_BATTERY))
    .on('shutdown', updatePower(status.SHUTDOWN))
    .on('lock-screen', updatePower(status.LOCK_SCREEN))
    .on('unlock-screen', updatePower(status.UNLOCK_SCREEN))
}
