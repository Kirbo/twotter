import { ReduxActionUpdate } from 'twotter'
import { SceneSetting, SettingsState } from '.'
import ACTION_TYPES from './actionTypes'
import initialState from './initialState'

export default (
  state: SettingsState = initialState,
  action: ReduxActionUpdate
) => {
  const { type, payload } = action

  const types = {
    [ACTION_TYPES.INITIAL]: (): SettingsState => ({
      ...state,
      ...payload.state,
    }),
    [ACTION_TYPES.SAVE_SERVER]: (): SettingsState => ({
      ...state,
      server: payload.server,
    }),
    [ACTION_TYPES.ADD_SETTING]: (): SettingsState => ({
      ...state,
      scenes: [...state.scenes, payload.setting],
    }),
    [ACTION_TYPES.REMOVE_SETTING]: (): SettingsState => ({
      ...state,
      scenes: state.scenes.filter(
        (s: any) => s.sceneName !== payload.setting.sceneName
      ),
    }),
    [ACTION_TYPES.SAVE_SETTING]: (): SettingsState => ({
      ...state,
      scenes: payload.setting?.sceneName
        ? state.scenes.map(
            (s: any): SceneSetting =>
              s.sceneName === payload.setting.sceneName ? payload.setting : s
          )
        : state.scenes,
      afk: payload.setting.afk || state.afk,
    }),
  }

  return (types[type] ? types[type]() : state) as SettingsState
}
