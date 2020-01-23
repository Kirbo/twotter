import { Scene } from 'twitcher';

export enum connectionStatus {
  INITIAL = 'initial',
  CONNECTED = 'connected',
  CONNECTING = 'connecting',
  DISCONNECTING = 'disconnecting',
  DISCONNECTED = 'disconnected',
  ERROR = 'error',
}

export type ConnectionState = connectionStatus;

export enum streamingStatus {
  INITIAL = 'initial',
  STARTING = 'starting',
  STARTED = 'started',
  STOPPING = 'stopping',
  STOPPED = 'stopped',
}

export type StreamingState = streamingStatus;

export enum recordingStatus {
  INITIAL = 'initial',
  STARTING = 'starting',
  STARTED = 'started',
  STOPPING = 'stopping',
  STOPPED = 'stopped',
  PAUSED = 'paused',
  RESUMED = 'resumed',
}

export type RecordingState = recordingStatus;

export interface IOBSState {
  connection: ConnectionState;
  streaming: StreamingState;
  recording: RecordingState;
  scenes: Scene[];
  currentScene: string;
}

export type OBSState = IOBSState;

export * from './actions';
