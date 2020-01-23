import { ReduxAction, Scene } from 'twitcher';

import ACTION_TYPES from '../actionTypes';

export const requestScenes = (): ReduxAction => ({
  type: ACTION_TYPES.REQUEST_SCENES,
  payload: {},
});

export const updateScenes = (newScenes: Scene[] = []): ReduxAction => ({
  type: ACTION_TYPES.UPDATE_SCENES,
  payload: { newScenes },
});

export const updateCurrentScene = (currentScene: string = ''): ReduxAction => ({
  type: ACTION_TYPES.CURRENT_SCENE,
  payload: { currentScene },
});


export const switchScene = (sceneName: string = ''): ReduxAction => ({
  type: ACTION_TYPES.SWITCH_SCENE,
  payload: { sceneName },
});
