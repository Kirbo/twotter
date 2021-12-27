import { ReduxActionRequest, ReduxActionUpdate } from 'twotter'
import { Scene } from '..'
import ACTION_TYPES from '../actionTypes'

export const requestScenes = (): ReduxActionRequest => ({
  type: ACTION_TYPES.REQUEST_SCENES,
})

export const updateScenes = (newScenes: Scene[] = []): ReduxActionUpdate => ({
  type: ACTION_TYPES.UPDATE_SCENES,
  payload: { newScenes },
})

export const updateCurrentScene = (
  currentScene: string = ''
): ReduxActionUpdate => ({
  type: ACTION_TYPES.CURRENT_SCENE,
  payload: { currentScene },
})

export const switchScene = (currentScene: string = ''): ReduxActionUpdate => ({
  type: ACTION_TYPES.SWITCH_SCENE,
  payload: { currentScene },
})

export const changeAfkGroupVisibility = (
  visible: boolean = false
): ReduxActionUpdate => ({
  type: ACTION_TYPES.CHANGE_AFK_GROUP_VISIBILITY,
  payload: { visible },
})
