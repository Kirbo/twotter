import {
  connectionStatus,
  OBSState,
  recordingStatus,
  streamingStatus,
} from '.';

export default {
  connection: {
    status: connectionStatus.INITIAL,
  },
  streaming: {
    status: streamingStatus.INITIAL,
    timecode: '00:00:00.000',
  },
  recording: {
    status: recordingStatus.INITIAL,
    timecode: '00:00:00.000',
  },
  currentScene: '',
  scenes: [],
  stats: {
    fps: 0,
    recording: false,
    strain: 0,
    streaming: false,
    averageFrameTime: 0,
    bytesPerSec: 0,
    cpuUsage: 0,
    freeDiskSpace: 0,
    kbitsPerSec: 0,
    memoryUsage: 0,
    numDroppedFrames: 0,
    numTotalFrames: 0,
    outputSkippedFrames: 0,
    outputTotalFrames: 0,
    previewOnly: false,
    recordingPaused: false,
    renderMissedFrames: 0,
    renderTotalFrames: 0,
    replayBufferActive: false,
  },
} as OBSState;
