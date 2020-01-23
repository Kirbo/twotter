import { ReduxAction } from 'twitcher';

import ACTION_TYPES from './actionTypes';
import initialState from './initialState';
import { OBSState } from '.';

export default (state: OBSState = initialState, action: ReduxAction) => {
  const { type, payload } = action;

  const types = {
    [ACTION_TYPES.STREAMING]: (): OBSState => ({
      ...state,
      streaming: payload.streaming,
    }),
    [ACTION_TYPES.RECORDING]: (): OBSState => ({
      ...state,
      recording: payload.recording,
    }),
  };

  return (types[type] ? types[type]() : state) as OBSState;
};
