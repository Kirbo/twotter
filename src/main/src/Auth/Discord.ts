import axios from 'axios';
import { v4 as uuid } from 'uuid';
import moment from 'moment';

import { getParameterByName } from '../Utils';
import log from '../Logger';
import store from '../../../redux/storeMain';
import packageJson from '../../../../package.json';
import { addAuthentication, refreshAuthentication } from '../../../redux/discord/actions';
import { DiscordSetting } from '../../../redux/discord';

const protocol = packageJson.product.Protocol;

const tokenApi = 'https://discordapp.com/api/oauth2/token';

export const handleDiscordAuth = (uri: string) => (
  new Promise((resolve, reject) => {
    try {
      const access_token = getParameterByName(uri, 'access_token');
      if (!access_token) {
        const code = getParameterByName(uri, 'code');
        if (code) {
          const url = `${tokenApi}?client_id=${process.env.DISCORD_OAUTH_CLIENT_ID}&client_secret=${process.env.DISCORD_OAUTH_CLIENT_SECRET}&code=${code}&grant_type=authorization_code&redirect_uri=${protocol}://${process.env.DISCORD_OAUTH_CALLBACK}`;
          axios
            .post(url)
            .then(response => {
              const { data } = response;
              const { access_token, refresh_token, expires_in } = data;
              const token = {
                id: uuid(),
                expiresIn: expires_in,
                expires: moment().add(expires_in, 'seconds').format(),
                accessToken: access_token,
                refreshToken: refresh_token,
                name: '',
              };
              store.dispatch(addAuthentication(token));
              resolve(response);
            })
            .catch(error => {
              log.error(error);
              reject(error);
            });
        } else {
          log.error(`no code "${code}" ${uri}`);
        }
      } else {
        const token = {
          id: uuid(),
          accessToken: access_token,
          name: '',
        };
        store.dispatch(addAuthentication(token));
        resolve(access_token);
      }
    } catch (error) {
      log.error('handleDiscordAuth', error);
      reject(error);
    }
  })
)

export const requestDiscordRefreshToken = (instance: DiscordSetting) => (
  new Promise((resolve, reject) => {
    console.log(`Requesting new Discord token for ${instance.id}`);
    try {
      const url = `${tokenApi}?grant_type=refresh_token&refresh_token=${instance.refreshToken}&client_id=${process.env.DISCORD_OAUTH_CLIENT_ID}&client_secret=${process.env.DISCORD_OAUTH_CLIENT_SECRET}`;
      const config = {
        headers: {
          Authorization: `Basic ${Buffer.from(`${process.env.DISCORD_OAUTH_CLIENT_ID}:${process.env.DISCORD_OAUTH_CLIENT_SECRET}`).toString('base64')}`
        }
      }
      axios
        .post(url, {}, config)
        .then(response => {
          const { data } = response;
          const { access_token, expires_in } = data;
          const token = {
            id: instance.id,
            expiresIn: expires_in,
            expires: moment().add(expires_in, 'seconds').format(),
            accessToken: access_token,
          };
          console.log(`New Discord token`, token);
          store.dispatch(refreshAuthentication(token));
          resolve(response);
        })
        .catch(error => {
          log.error(error);
          reject(error);
        });
    } catch (error) {
      log.error('handleSpotifyAuth', error);
      reject(error);
    }
  })
)
