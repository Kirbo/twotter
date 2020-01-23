import { ReduxAction } from 'twitcher';

import ACTION_TYPES from '../actionTypes';
import {
  StreamingState,
  RecordingState,
  streamingStatus,
  recordingStatus,
} from '..';


export const streaming = (newStatus: StreamingState = streamingStatus.INITIAL): ReduxAction => ({
  type: ACTION_TYPES.STREAMING,
  payload: { newStatus },
});

export const recording = (newStatus: RecordingState = recordingStatus.INITIAL): ReduxAction => ({
  type: ACTION_TYPES.RECORDING,
  payload: { newStatus },
});
