import { combineReducers } from 'redux';
import { connectRouter } from 'connected-react-router';

import connection from './connection/reducers';
import powerState from './powerState/reducers';
import obs from './obs/reducers';
import settings from './settings/reducers';

const rootReducer = {
  connection,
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
