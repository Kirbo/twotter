import { OBSState, connectionStatus, streamingStatus, recordingStatus } from '.';

export default {
  connection: connectionStatus.INITIAL,
  streaming: streamingStatus.INITIAL,
  recording: recordingStatus.INITIAL,
  scenes: [],
  currentScene: '',
} as OBSState;
