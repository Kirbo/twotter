import { ReduxAction } from 'twitcher';

import ACTION_TYPES from './actionTypes';
import initialState from './initialState';
import { OBSState } from '.';

export default (state: OBSState = initialState, action: ReduxAction) => {
  const { type, payload } = action;

  const types = {
    // Connection reducers
    [ACTION_TYPES.CONNECTION_STATE]: (): OBSState => ({
      ...state,
      connection: payload.newStatus,
    }),
    [ACTION_TYPES.CONNECT]: (): OBSState => ({
      ...state,
      connection: payload.newStatus,
    }),
    [ACTION_TYPES.DISCONNECT]: (): OBSState => ({
      ...state,
      connection: payload.newStatus,
    }),

    // Streaming reducers
    [ACTION_TYPES.STREAMING]: (): OBSState => ({
      ...state,
      streaming: payload.newStatus,
    }),
    [ACTION_TYPES.RECORDING]: (): OBSState => ({
      ...state,
      recording: payload.newStatus,
    }),

    // Scene reducers
    [ACTION_TYPES.REQUEST_SCENES]: (): OBSState => ({
      ...state,
    }),
    [ACTION_TYPES.UPDATE_SCENES]: (): OBSState => ({
      ...state,
      scenes: payload.newScenes,
    }),
    [ACTION_TYPES.CURRENT_SCENE]: (): OBSState => ({
      ...state,
      currentScene: payload.currentScene,
    }),
    [ACTION_TYPES.SWITCH_SCENE]: (): OBSState => ({
      ...state,
      currentScene: payload.sceneName,
    }),
  };

  return (types[type] ? types[type]() : state) as OBSState;
};
