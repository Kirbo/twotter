import { combineReducers } from 'redux';
import { connectRouter } from 'connected-react-router';

import powerState from './powerState/reducers';
import obs from './obs/reducers';
import settings from './settings/reducers';
import twitch from './twitch/reducers';
import discord from './discord/reducers';
import spotify from './spotify/reducers';

const rootReducer = {
  powerState,
  obs,
  settings,
  twitch,
  discord,
  spotify,
};

export const rootReducerRenderer = (history: any) => combineReducers({
  router: connectRouter(history),
  ...rootReducer,
});

export const rootReducerMain = combineReducers({
  ...rootReducer,
});

export const rootReducerOverlay = (history: any) => combineReducers({
  router: connectRouter(history),
  ...rootReducer,
});
