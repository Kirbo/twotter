import axios from 'axios'
import moment from 'moment'
import { v4 as uuid } from 'uuid'
import packageJson from '../../../../package.json'
import { SpotifySetting } from '../../../redux/spotify'
import {
  addAuthentication,
  refreshAuthentication,
  refreshAuthenticationStatus,
} from '../../../redux/spotify/actions'
import store from '../../../redux/storeMain'
import log from '../Logger'
import { getParameterByName } from '../Utils'

const protocol = packageJson.product.Protocol

const tokenApi = 'https://accounts.spotify.com/api/token'
const api = 'https://api.spotify.com/v1'

export const generateConfig = (accessToken: string) => ({
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
    Authorization: `Bearer ${accessToken}`,
  },
})

export const handleSpotifyAuth = (uri: string) =>
  new Promise((resolve, reject) => {
    try {
      const code = getParameterByName(uri, 'code')
      if (code) {
        const url = `${tokenApi}?client_id=${process.env.SPOTIFY_OAUTH_CLIENT_ID}&client_secret=${process.env.SPOTIFY_OAUTH_CLIENT_SECRET}&code=${code}&grant_type=authorization_code&redirect_uri=${protocol}://${process.env.SPOTIFY_OAUTH_CALLBACK}`
        axios
          .post(url)
          .then(async response => {
            const { data } = response
            const { access_token, refresh_token, expires_in } = data

            const me = await axios.get(
              `${api}/me`,
              generateConfig(access_token)
            )
            const { display_name, id, images } = me.data

            const token: SpotifySetting = {
              id: uuid(),
              expiresIn: expires_in,
              expires: moment().add(expires_in, 'seconds').format(),
              accessToken: access_token,
              refreshToken: refresh_token,
              name: display_name,
              userId: id,
              images,
              status: 'fetched',
              nowPlayingSettings: {
                name: 'true',
                tracking: 'true',
                progress: 'true',
                interval: '1',
                hideEffect: 'slideDown',
              },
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
      log.error('handleSpotifyAuth', error)
      reject(error)
    }
  })

export const requestSpotifyRefreshToken = (instance: SpotifySetting) =>
  new Promise((resolve, reject) => {
    try {
      store.dispatch(
        refreshAuthenticationStatus({
          ...instance,
          status: 'fetching',
        })
      )

      const url = tokenApi
      const requestData = `grant_type=refresh_token&refresh_token=${instance.refreshToken}`
      const config = {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Authorization: `Basic ${Buffer.from(
            `${process.env.SPOTIFY_OAUTH_CLIENT_ID}:${process.env.SPOTIFY_OAUTH_CLIENT_SECRET}`
          ).toString('base64')}`,
        },
      }
      axios
        .post(url, requestData, config)
        .then(response => {
          const { data } = response
          const { access_token, expires_in } = data
          const token = {
            id: instance.id,
            expiresIn: expires_in,
            expires: moment().add(expires_in, 'seconds').format(),
            accessToken: access_token,
            status: 'fetched',
          }
          store.dispatch(refreshAuthentication(token))
          resolve(response)
        })
        .catch(error => {
          log.error(error)
          reject(error)
        })
    } catch (error) {
      log.error('handleSpotifyAuth', error)
      reject(error)
    }
  })
