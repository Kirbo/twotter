export enum status {
  INITIAL = 'initial',
  CONNECTED = 'connected',
  CONNECTING = 'connecting',
  DISCONNECTING = 'disconnecting',
  DISCONNECTED = 'disconnected',
  ERROR = 'error',
}

export type ConnectionState = status;

export * from './actions';
