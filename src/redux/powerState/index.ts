export enum status {
  SUSPEND = 'suspend',
  RESUME = 'resume',
  ON_AC = 'on-ac',
  ON_BATTERY = 'on-battery',
  SHUTDOWN = 'shutdown',
  LOCK_SCREEN = 'lock-screen',
  UNLOCK_SCREEN = 'unlock-screen',
}

export interface PowerState {
  powerState: status
  idleTime: number
  presence: Presence
}

export enum Presence {
  IDLE = 'idle',
  ACTIVE = 'active',
}

export * from './actions'

export const preventInterval = [
  status.SUSPEND,
  status.SHUTDOWN,
  status.LOCK_SCREEN,
]

export const updateEvents = [
  status.RESUME,
  status.ON_AC,
  status.ON_BATTERY,
  status.UNLOCK_SCREEN,
]

export const preventedPowerStates = (powerState: status) =>
  preventInterval.includes(powerState)

export const updatePowerStates = (powerState: status) =>
  updateEvents.includes(powerState)
