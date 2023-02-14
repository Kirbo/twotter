import axios from 'axios'
import { v4 as uuid } from 'uuid'
import moment from 'moment'

import { getParameterByName } from '../Utils'
import log from '../Logger'
import store from '../../../redux/storeMain'
// import packageJson from '../../../../package.json'
import {
  addAuthentication,
  refreshAuthentication,
} from '../../../redux/twitch/actions'
import { TwitchSetting } from '../../../redux/twitch'

// const protocol = packageJson.product.Protocol

const tokenApi = 'https://id.twitch.tv/oauth2/token'
const api = 'https://api.twitch.tv/helix'

export const generateConfig = (accessToken: string) => ({
  headers: {
    'Client-ID': process.env.TWITCH_OAUTH_CLIENT_ID,
    Authorization: `Bearer ${accessToken}`,
  },
})

export const handleTwitchAuth = (uri: string) =>
  new Promise((resolve, reject) => {
    try {
      const code = getParameterByName(uri, 'code')
      if (code) {
        const url = `${tokenApi}?client_id=${process.env.TWITCH_OAUTH_CLIENT_ID}&client_secret=${process.env.TWITCH_OAUTH_CLIENT_SECRET}&code=${code}&grant_type=authorization_code&redirect_uri=${process.env.TWITCH_OAUTH_CALLBACK_TEMPORARY}`
        axios
          .post(url)
          .then(async response => {
            const { data } = response
            const { access_token, refresh_token, expires_in } = data

            const config = generateConfig(access_token)

            const users = (await axios.get(`${api}/users`, config)).data
            const [me] = users.data
            const {
              id,
              display_name,
              profile_image_url,
              description,
              broadcaster_type,
            } = me

            const token = {
              id: uuid(),
              expiresIn: expires_in,
              expires: moment().add(expires_in, 'seconds').format(),
              accessToken: access_token,
              refreshToken: refresh_token,
              name: display_name,
              userId: id,
              logo: profile_image_url,
              description,
              broadcaster_type,
            }
            store.dispatch(addAuthentication(token))
            resolve(response)
          })
          .catch(error => {
            log.error(error)
            reject(error)
          })
      } else {
        log.error(`no code "${code}"`)
      }
    } catch (error) {
      log.error('handleTwitchAuth', error)
      reject(error)
    }
  })

export const requestTwitchRefreshToken = (instance: TwitchSetting) =>
  new Promise((resolve, reject) => {
    try {
      const url = `${tokenApi}?grant_type=refresh_token&refresh_token=${instance.refreshToken}&client_id=${process.env.TWITCH_OAUTH_CLIENT_ID}&client_secret=${process.env.TWITCH_OAUTH_CLIENT_SECRET}`
      axios
        .post(url)
        .then(response => {
          const { data } = response
          const { access_token, expires_in } = data
          const token = {
            id: instance.id,
            expiresIn: expires_in,
            expires: moment().add(expires_in, 'seconds').format(),
            accessToken: access_token,
          }
          store.dispatch(refreshAuthentication(token))
          resolve(response)
        })
        .catch(error => {
          log.error(error)
          reject(error)
        })
    } catch (error) {
      log.error('handleTwitchAuth', error)
      reject(error)
    }
  })
