import sagaMonitor from '@redux-saga/simple-saga-monitor'
import axios from 'axios'
import {
  forwardToRenderer,
  replayActionMain,
  triggerAlias,
} from 'electron-redux'
import express from 'express'
import { Server } from 'http'
import path from 'path'
import { applyMiddleware, compose, createStore } from 'redux'
import createSagaMiddleware, { END } from 'redux-saga'
import thunk from 'redux-thunk'
import * as ioSetup from 'socket.io'
import { ReduxActionUpdate, TwotterStore } from 'twotter'
import storage from '../main/src/Storage'
import { initial as initialDiscord } from './discord/actions'
import discord from './discord/initialState'
import { rootReducerMain } from './rootReducer'
import { initial as initialSettings } from './settings/actions'
import settings from './settings/initialState'
import { initial as initialSpotify } from './spotify/actions'
import spotify from './spotify/initialState'
import { initial as initialTwitch } from './twitch/actions'
import twitch from './twitch/initialState'
import { initial as initialWebhook } from './webhook/actions'
import webhook from './webhook/initialState'

const expressApp = express()
const server = new Server(expressApp)

const io = ioSetup(server)

server.listen(80)

if (process.env.NODE_ENV === 'production') {
  expressApp.use(express.static(path.join(__dirname)))
  expressApp.get('/overlay', (req: any, res: any) => {
    res.sendFile(path.resolve(__dirname, 'overlay.html'))
  })
} else {
  expressApp.get('/overlay', (req: any, res: any) => {
    axios({
      method: 'get',
      url: 'http://localhost:9081/overlay.html',
      responseType: 'stream',
    }).then(response => {
      response.data.pipe(res)
    })
  })
  expressApp.get('*', (req: any, res: any) => {
    axios({
      method: 'get',
      url: `http://localhost:9081${req.originalUrl}`,
      responseType: 'stream',
    }).then(response => {
      response.data.pipe(res)
    })
  })
}

const configureStore = (initialState: any = {}) => {
  const sagaMiddleware = createSagaMiddleware({ sagaMonitor })

  const enhancer: any = compose(
    applyMiddleware(
      triggerAlias,
      sagaMiddleware,
      thunk,
      () => next => (action: ReduxActionUpdate) => {
        const nextState = next(action)
        io.emit('action', nextState)
        return nextState
      },
      forwardToRenderer
    )
  )

  const store = createStore(
    rootReducerMain,
    initialState,
    enhancer
  ) as TwotterStore

  replayActionMain(store)

  io.on('connection', (socket: any) => {
    socket.emit('connected', store.getState())
  })

  store.dispatch(initialDiscord(storage.get('discord', discord)))
  store.dispatch(initialSettings(storage.get('settings', settings)))
  store.dispatch(initialSpotify(storage.get('spotify', spotify)))
  store.dispatch(initialTwitch(storage.get('twitch', twitch)))
  store.dispatch(initialWebhook(storage.get('webhook', webhook)))

  if (module.hot) {
    module.hot.accept()

    module.hot.accept('./rootReducer.ts', () => {
      const nextRootReducerMain = require('./rootReducer').rootReducerMain
      store.replaceReducer(nextRootReducerMain)
    })

    module.hot.accept('./rootSaga.ts', () => {
      const nextRootSaga = require('./rootSaga')
      store.runSaga(nextRootSaga)
    })
  }

  store.runSaga = sagaMiddleware.run
  store.close = () => store.dispatch(END)
  return store
}

export default configureStore()
