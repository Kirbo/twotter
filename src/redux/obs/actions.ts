import { ReduxAction } from 'twitcher';

import ACTION_TYPES from './actionTypes';

export const stream = (streaming: boolean = false): ReduxAction => ({
  type: ACTION_TYPES.STREAMING,
  payload: { streaming },
});

export const record = (recording: boolean = false): ReduxAction => ({
  type: ACTION_TYPES.RECORDING,
  payload: { recording },
});
