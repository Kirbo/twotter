export enum status {
  SUSPEND         = 'suspend',
  RESUME          = 'resume',
  ON_AC           = 'on-ac',
  ON_BATTERY      = 'on-battery',
  SHUTDOWN        = 'shutdown',
  LOCK_SCREEN     = 'lock-screen',
  UNLOCK_SCREEN   = 'unlock-screen',
}

export type PowerState = status;

export * from './actions';

export const preventInterval = [
  status.SUSPEND,
  status.SHUTDOWN,
  status.LOCK_SCREEN,
];

export const updateEvents = [
  status.RESUME,
  status.UNLOCK_SCREEN,
];

export const preventedPowerStates = (powerState: PowerState) => preventInterval.includes(powerState);
export const updatePowerStates = (powerState: PowerState) => updateEvents.includes(powerState);
