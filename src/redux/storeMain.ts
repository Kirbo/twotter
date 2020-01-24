import { ReduxActionUpdate, TwitcherStore } from 'twitcher';

import { applyMiddleware, compose, createStore } from 'redux';
import createSagaMiddleware, { END } from 'redux-saga';
import sagaMonitor from '@redux-saga/simple-saga-monitor';
import thunk from 'redux-thunk';
import { electronEnhancer } from 'redux-electron-store';

import { rootReducerMain } from './rootReducer';

const configureStore = (initialState: object = {}) => {
  const sagaMiddleware = createSagaMiddleware({ sagaMonitor });

  const enhancer: any = compose(
    applyMiddleware(
      sagaMiddleware,
      thunk,
    ),
    electronEnhancer({
      dispatchProxy: (a: ReduxActionUpdate) => store.dispatch(a),
    }),
  );

  const store = createStore(
    rootReducerMain,
    initialState,
    enhancer,
  ) as TwitcherStore;

  if (module.hot) {
    module.hot.accept();

    module.hot.accept('./rootReducer.ts', () => {
      const nextRootReducerMain = require('./rootReducer').rootReducerMain;
      store.replaceReducer(nextRootReducerMain);
    });

    module.hot.accept('./rootSaga.ts', () => {
      const nextRootSaga = require('./rootSaga');
      store.runSaga(nextRootSaga);
    });
  }

  store.runSaga = sagaMiddleware.run;
  store.close = () => store.dispatch(END);
  return store;
};

export default configureStore();
