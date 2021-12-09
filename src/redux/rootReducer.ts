import { connectRouter } from 'connected-react-router'
import { combineReducers } from 'redux'
import discord from './discord/reducers'
import obs from './obs/reducers'
import powerState from './powerState/reducers'
import settings from './settings/reducers'
import socket from './socket/reducers'
import spotify from './spotify/reducers'
import twitch from './twitch/reducers'
import webhook from './webhook/reducers'

const rootReducer = {
  powerState,
  obs,
  settings,
  twitch,
  discord,
  spotify,
  socket,
  webhook,
}

export const rootReducerRenderer = (history: any) =>
  combineReducers({
    router: connectRouter(history),
    ...rootReducer,
  })

export const rootReducerMain = combineReducers({
  ...rootReducer,
})

export const rootReducerOverlay = (history: any) =>
  combineReducers({
    router: connectRouter(history),
    ...rootReducer,
  })
