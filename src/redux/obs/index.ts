import { SceneItem } from 'obs-websocket-js'

export interface Scene {
  name: string
  sources: SceneItem[]
}

export enum connectionStatus {
  INITIAL = 'initial',
  CONNECTED = 'connected',
  CONNECTING = 'connecting',
  DISCONNECTING = 'disconnecting',
  DISCONNECTED = 'disconnected',
  ERROR = 'error',
}

interface IConnectionState {
  status: connectionStatus
  update?: boolean
}

export type ConnectionState = IConnectionState

export enum streamingStatus {
  INITIAL = 'initial',
  STARTING = 'starting',
  STARTED = 'started',
  STOPPING = 'stopping',
  STOPPED = 'stopped',
}

interface IStreamingState {
  status: streamingStatus
  timecode?: string
}

export type StreamingState = IStreamingState

export enum recordingStatus {
  INITIAL = 'initial',
  STARTING = 'starting',
  STARTED = 'started',
  STOPPING = 'stopping',
  STOPPED = 'stopped',
  PAUSED = 'paused',
  RESUMED = 'resumed',
}
interface IRecordingState {
  status: recordingStatus
  timecode?: string
}

export type RecordingState = IRecordingState

interface IStatsState {
  previewOnly: boolean
  replayBufferActive: boolean
  fps: number
  strain: number
  averageFrameTime: number
  cpuUsage: number
  memoryUsage: number
  bytesPerSec: number
  kbitsPerSec: number
  freeDiskSpace: number
  numDroppedFrames: number
  numTotalFrames: number
  outputSkippedFrames: number
  outputTotalFrames: number
  renderMissedFrames: number
  renderTotalFrames: number
}

export type StatsState = IStatsState

export interface IOBSState {
  connection: ConnectionState
  streaming: StreamingState
  recording: RecordingState
  scenes: Scene[]
  stats: StatsState
  currentScene: string
}

export type OBSState = IOBSState

export * from './actions'
