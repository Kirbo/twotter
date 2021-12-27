import { ReduxActionUpdate } from 'twotter'
import { OBSState } from '.'
import ACTION_TYPES from './actionTypes'
import initialState from './initialState'

export default (state: OBSState = initialState, action: ReduxActionUpdate) => {
  const { type, payload } = action

  const types = {
    // Initial
    [ACTION_TYPES.INITIAL]: (): OBSState => ({
      ...state,
      ...payload.state,
    }),
    // Connection reducers
    [ACTION_TYPES.REQUEST_CONNECT]: (): OBSState => ({
      ...state,
      connection: {
        ...state.connection,
        ...payload.connection,
      },
    }),
    [ACTION_TYPES.REQUEST_DISCONNECT]: (): OBSState => ({
      ...initialState,
      connection: {
        ...state.connection,
        ...payload.connection,
      },
    }),
    [ACTION_TYPES.CONNECTION_STATE]: (): OBSState => ({
      ...state,
      connection: {
        ...state.connection,
        ...payload.connection,
      },
    }),

    // Streaming reducers
    [ACTION_TYPES.REQUEST_STREAMING_STATUS]: (): OBSState => state,
    [ACTION_TYPES.STREAMING]: (): OBSState => ({
      ...state,
      streaming: {
        ...state.streaming,
        ...payload.streaming,
      },
    }),
    [ACTION_TYPES.RECORDING]: (): OBSState => ({
      ...state,
      recording: {
        ...state.recording,
        ...payload.recording,
      },
    }),
    [ACTION_TYPES.UPDATE_STATS]: (): OBSState => ({
      ...state,
      stats: {
        ...state.stats,
        ...payload.stats,
      },
    }),

    // Scene reducers
    [ACTION_TYPES.REQUEST_SCENES]: (): OBSState => state,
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
      currentScene: payload.currentScene,
    }),
    [ACTION_TYPES.CHANGE_AFK_GROUP_VISIBILITY]: (): OBSState => ({
      ...state,
    }),
  }

  return (types[type] ? types[type]() : state) as OBSState
}
