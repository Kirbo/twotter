import axios from 'axios'
import { select } from 'redux-saga/effects'

import log from '../../main/src/Logger'
import storage from '../../main/src/Storage'
import { SCOPE } from './actionTypes'

const api = 'https://api.twitch.tv/helix'

export const generateConfig = (accessToken: string) => ({
  headers: {
    'Client-ID': process.env.TWITCH_OAUTH_CLIENT_ID,
    Authorization: `Bearer ${accessToken}`,
  },
})

export function* storageSave() {
  const store = yield select()
  storage.set(SCOPE, store[SCOPE])
}

export function* requestUpdateCategory(currentScene: string) {
  const { settings, twitch } = yield select()
  if (settings.scenes.find((s: any) => s.sceneName === currentScene)) {
    const { category, twitchId, title } =
      settings.scenes.find((s: any) => s.sceneName === currentScene) || {}
    const { accessToken, userId } =
      twitch.tokens.find((t: any) => t.id === twitchId) || {}

    const config = generateConfig(accessToken)

    axios
      .get(`${api}/games?name=${category}`, config)
      .then(response => {
        const { data } = response.data
        const { id } = data[0]

        const payload = {
          broadcaster_id: userId,
          title,
          game_id: id,
        }

        const url = `${api}/channels`
        axios.patch(url, payload, config).catch(error => {
          log.error(error)
        })
      })
      .catch(error => {
        log.error(error)
      })
  }
}
