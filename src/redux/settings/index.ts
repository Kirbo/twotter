export interface IServerState {
  host: string;
  port: number;
  password?: string;
}

export type ServerState = IServerState;

export interface ISettingsState {
  server: ServerState;
  scenes: object[];
}

export type SettingsState = ISettingsState;

export * from './actions';
