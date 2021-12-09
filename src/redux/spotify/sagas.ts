import axios, { AxiosRequestConfig } from 'axios'
import moment from 'moment'
import { select } from 'redux-saga/effects'
import { RootState } from 'twotter'
import { NowPlayingState, SpotifyArtist, SpotifySetting } from '.'
import storage from '../../main/src/Storage'
import { connectionStatus, streamingStatus } from '../obs'
import store from '../storeMain'
import { WebhookHooks } from '../webhook'
import { nowPlaying, songChanged } from './actions'
import { SCOPE } from './actionTypes'

export function* storageSave() {
  const state: RootState = yield select()
  const currentState = state[SCOPE]

  const save = Object.entries(currentState).reduce((accum, [key, value]) => {
    if (key !== 'nowPlaying') {
      return {
        ...accum,
        [key]: value,
      }
    }

    return accum
  }, {})

  storage.set(SCOPE, save)
}

export function* songChangedWebhook() {
  const state: RootState = yield select()
  const { spotify, webhook: webhooksData, obs } = state
  const { webhooks } = webhooksData

  if (
    obs.connection.status === connectionStatus.CONNECTED &&
    [streamingStatus.STARTING, streamingStatus.STARTED].includes(
      obs.streaming.status
    )
  ) {
    spotify.nowPlaying.forEach(np => {
      webhooks.forEach(webhook => {
        if (webhook.hooks?.includes(WebhookHooks.NOW_PLAYING)) {
          const content = `Now playing: ${np.artist} - ${np.song}\n${np.spotifyUrl}`

          axios.post(webhook.url, {
            content,
          })

          // console.log('content', content);
        }
      })
    })
  }
}

export function compareNowPlaying(state: RootState, current: NowPlayingState) {
  const { spotify } = state
  const { tokens, nowPlaying: nowPlayingData = [] } = spotify

  tokens.forEach(token => {
    const old = nowPlayingData.find(oldNp => oldNp.tokenId === token.id)

    if (
      (old?.isPlaying &&
        current.isPlaying &&
        (old?.artist !== current.artist ||
          old?.song !== current.song ||
          old?.album !== current.album ||
          old?.durationMs !== current.durationMs)) ||
      (!old?.isPlaying && current.isPlaying)
    ) {
      console.log(
        `${current.artist} - ${current.song} (${current.album}) ${
          current.durationMs / 1000
        }sec`
      )
      store.dispatch(songChanged(current))
    } else {
      store.dispatch(nowPlaying(current))
    }
  })
}

export function updateNowPlaying(state: RootState, instance: SpotifySetting) {
  const { accessToken, expires } = instance
  const config = {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  } as AxiosRequestConfig

  if (moment(expires) < moment() || instance.status === 'fetching') {
    return
  }

  const old = state?.spotify?.nowPlaying?.find(
    token => token.tokenId === instance.id
  )

  axios
    .get('https://api.spotify.com/v1/me/player/currently-playing', config)
    .then(response => {
      const { data } = response
      const { item } = data

      if (item && item.artists.length && item.album.name && item.name) {
        const currentlyPlaying = {
          tokenId: instance.id,
          artist: item.artists
            .map((artist: SpotifyArtist) => artist.name)
            .join(', '),
          album: item.album.name,
          song: item.name,
          isPlaying: data.is_playing,
          progressMs: data.progress_ms,
          durationMs: item.duration_ms,
          spotifyUrl: item.external_urls.spotify,
        }

        if (!old || JSON.stringify(old) !== JSON.stringify(currentlyPlaying)) {
          compareNowPlaying(state, currentlyPlaying)
        }
      } else if (!data.is_playing) {
        const currentlyPlaying = {
          tokenId: instance.id,
          artist: '',
          album: '',
          song: '',
          isPlaying: data.is_playing,
          progressMs: 0,
          durationMs: 0,
          spotifyUrl: '',
        }

        if (!old || JSON.stringify(old) !== JSON.stringify(currentlyPlaying)) {
          store.dispatch(nowPlaying(currentlyPlaying))
        }
      }
    })
    .catch(error => {
      if (!error.code || (error.code && error.code !== 'ECANCELED')) {
        console.error('nowPlaying error', error)
      }
    })
}
