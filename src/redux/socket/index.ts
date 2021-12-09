export const SocketConnectionStatuses = {
  INITIAL: 'initial',
  CONNECTED: 'connected',
  DISCONNECTED: 'disconnected',
} as const

export type SocketConnectionStatus =
  typeof SocketConnectionStatuses[keyof typeof SocketConnectionStatuses]

export interface SocketState {
  status: SocketConnectionStatus
}

export * from './actions'
