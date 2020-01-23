import { combineReducers } from 'redux';
import { connectRouter } from 'connected-react-router';

import powerState from './powerState/reducers';
import obs from './obs/reducers';
import settings from './settings/reducers';

const rootReducer = {
  powerState,
  obs,
  settings,
};

export const rootReducerRenderer = (history: any) => combineReducers({
  router: connectRouter(history),
  ...rootReducer,
});

export const rootReducerMain = combineReducers({
  ...rootReducer,
});
