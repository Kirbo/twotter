import { ReduxActionUpdate, ReduxActionRequest } from 'twotter';

import ACTION_TYPES from '../actionTypes';
import { StreamingState, RecordingState, StatsState } from '..';

export const requestStreamingStatus = (): ReduxActionRequest => ({
  type: ACTION_TYPES.REQUEST_STREAMING_STATUS,
});

export const updateStreaming = (
  streaming: StreamingState
): ReduxActionUpdate => ({
  type: ACTION_TYPES.STREAMING,
  payload: { streaming },
});

export const updateRecording = (
  recording: RecordingState
): ReduxActionUpdate => ({
  type: ACTION_TYPES.RECORDING,
  payload: { recording },
});

export const updateStats = (stats: StatsState): ReduxActionUpdate => ({
  type: ACTION_TYPES.UPDATE_STATS,
  payload: { stats },
});
