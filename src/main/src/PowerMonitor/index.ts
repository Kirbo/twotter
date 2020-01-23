import { TwitcherStore } from 'twitcher';
import { powerMonitor } from 'electron';

import { startTimers, stopTimers } from '../timers';
import { status, PowerState, updatePowerState, preventedPowerStates } from '../../../redux/powerState';

export const watchPowerStates = (store: TwitcherStore) => {
  const updatePower = (newStatus: PowerState) => () => {
    store.dispatch(updatePowerState(newStatus));
    if (preventedPowerStates(newStatus)) {
      stopTimers();
    } else {
      startTimers(store);
    }
  };

  powerMonitor
    .on('suspend', updatePower(status.SUSPEND))
    .on('resume', updatePower(status.RESUME))
    .on('on-ac', updatePower(status.ON_AC))
    .on('on-battery', updatePower(status.ON_BATTERY))
    .on('shutdown', updatePower(status.SHUTDOWN))
    .on('lock-screen', updatePower(status.LOCK_SCREEN))
    .on('unlock-screen', updatePower(status.UNLOCK_SCREEN));
};
