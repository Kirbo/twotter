import { routerMiddleware } from 'connected-react-router'
import { createHashHistory } from 'history'
import { applyMiddleware, compose, createStore } from 'redux'
import thunk from 'redux-thunk'
import io from 'socket.io-client'
import { initial as initialDiscord } from './discord/actions'
// import { initial as initialObs } from './obs/actions';
import { initial as initialPowerState } from './powerState/actions'
import { rootReducerOverlay } from './rootReducer'
import { initial as initialSettings } from './settings/actions'
import { SocketConnectionStatuses, updateSocketState } from './socket'
import { initial as initialSpotify } from './spotify/actions'
import { initial as initialTwitch } from './twitch/actions'
import { initial as initialWebhook } from './webhook/actions'

export const history: any = createHashHistory({ hashType: 'slash' })

declare global {
  // tslint:disable-next-line:interface-name
  interface Window {
    __REDUX_DEVTOOLS_EXTENSION_COMPOSE__?: typeof compose
  }
}

const composeEnhancer = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose
// const composeEnhancer = compose;

const configureStore = (initialState: object = {}) => {
  const enhancer: any = composeEnhancer(
    applyMiddleware(routerMiddleware(history), thunk)
  )

  const store = createStore(rootReducerOverlay(history), initialState, enhancer)

  const socket = io.connect('http://localhost')
  socket
    .on('connected', (state: any) => {
      store.dispatch(
        updateSocketState({
          status: SocketConnectionStatuses.CONNECTED,
        })
      )

      store.dispatch(initialDiscord(state.discord))
      // store.dispatch(initialObs(state.obs));
      store.dispatch(initialPowerState(state.powerState))
      store.dispatch(initialSettings(state.settings))
      store.dispatch(initialSpotify(state.spotify))
      store.dispatch(initialTwitch(state.twitch))
      store.dispatch(initialWebhook(state.webhook))
    })
    .on('action', (data: any) => {
      store.dispatch(data)
    })
    .on('disconnect', () => {
      store.dispatch(
        updateSocketState({
          status: SocketConnectionStatuses.DISCONNECTED,
        })
      )
    })

  if (module.hot) {
    module.hot.accept('./rootReducer.ts', () => {
      store.replaceReducer(rootReducerOverlay(history))
    })
  }

  return store
}

export default configureStore()
