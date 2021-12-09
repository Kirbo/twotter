import { routerMiddleware } from 'connected-react-router'
import {
  forwardToMainWithParams,
  getInitialStateRenderer,
  replayActionRenderer,
} from 'electron-redux'
import { createHashHistory } from 'history'
import { applyMiddleware, compose, createStore } from 'redux'
import thunk from 'redux-thunk'
import { RootState } from 'twotter'
import { rootReducerRenderer } from './rootReducer'

export const history: any = createHashHistory({ hashType: 'slash' })

declare global {
  // tslint:disable-next-line:interface-name
  interface Window {
    __REDUX_DEVTOOLS_EXTENSION_COMPOSE__?: typeof compose
  }
}

const initialState: RootState = getInitialStateRenderer()

const composeEnhancer = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose
// const composeEnhancer = compose;

const configureStore = () => {
  const enhancer: any = composeEnhancer(
    applyMiddleware(
      forwardToMainWithParams({
        blacklist: [/^@@/],
      }),
      routerMiddleware(history),
      thunk
    )
  )

  const store = createStore(
    rootReducerRenderer(history),
    initialState,
    enhancer
  )

  replayActionRenderer(store)

  if (module.hot) {
    module.hot.accept('./rootReducer.ts', () => {
      store.replaceReducer(rootReducerRenderer(history))
    })
  }

  return store
}

export default configureStore()
