import { ReduxActionUpdate } from 'twotter';

import { createHashHistory } from 'history';
import { applyMiddleware, compose, createStore } from 'redux';
import { routerMiddleware } from 'connected-react-router';
import thunk from 'redux-thunk';
import { electronEnhancer } from 'redux-electron-store';

import { rootReducerRenderer } from './rootReducer';

export const history: any = createHashHistory({ hashType: 'slash' });

declare global {
  // tslint:disable-next-line:interface-name
  interface Window {
    __REDUX_DEVTOOLS_EXTENSION_COMPOSE__?: typeof compose;
  }
}

const composeEnhancer = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
// const composeEnhancer = compose;

const configureStore = (initialState: object = {}) => {
  const enhancer: any = composeEnhancer(
    applyMiddleware(
      routerMiddleware(history),
      thunk,
    ),
    electronEnhancer({
      dispatchProxy: (a: ReduxActionUpdate) => store.dispatch(a),
      actionFilter: (action: any) => action.type !== '@@router/LOCATION_CHANGE',
    }),
  );

  const store = createStore(
    rootReducerRenderer(history),
    initialState,
    enhancer,
  );

  if (module.hot) {
    module.hot.accept('./rootReducer.ts', () => {
      store.replaceReducer(rootReducerRenderer(history));
    });
  }

  return store;
};

export default configureStore();
