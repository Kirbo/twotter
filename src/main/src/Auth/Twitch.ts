import axios from 'axios';

import { v4 as uuid } from 'uuid';

import { getParameterByName } from '../Utils';
import log from '../Logger';

import { addAuthentication } from '../../../redux/twitch/actions';

import packageJson from '../../../../package.json';

const protocol = packageJson.product.Protocol;

export const handleTwitchAuth = (store: any, uri: string) => (
  new Promise((resolve, reject) => {
    try {
      const access_token = getParameterByName(uri, 'access_token');
      if (!access_token) {
        const code = getParameterByName(uri, 'code');
        const url = `https://id.twitch.tv/oauth2/token?client_id=${process.env.TWITCH_OAUTH_CLIENT_ID}&client_secret=${process.env.TWITCH_OAUTH_CLIENT_SECRET}&code=${code}&grant_type=authorization_code&redirect_uri=${protocol}://${process.env.TWITCH_OAUTH_CALLBACK}`;
        axios
          .post(url)
          .then(response => {
            resolve(response);
          })
          .catch(error => {
            log.error(error);
            reject(error);
          });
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
      log.error('handleTwitchAuth', error);
      reject(error);
    }
  })
)
