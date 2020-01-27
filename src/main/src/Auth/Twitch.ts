import axios from 'axios';

import { getParameterByName } from '../Utils';
import log from '../../../logger';

import packageJson from '../../../../package.json';

const protocol = packageJson.product.Protocol;

export const handleTwitchAuth = (uri: string) => (
  new Promise((resolve, reject) => {
    try {
      const access_token = getParameterByName(uri, 'access_token');
      if (!access_token) {
        const code = getParameterByName(uri, 'code');
        const url = `https://id.twitch.tv/oauth2/token?client_id=${process.env.TWITCH_OAUTH_CLIENT_ID}&client_secret=${process.env.TWITCH_OAUTH_CLIENT_SECRET}&code=${code}&grant_type=authorization_code&redirect_uri=${protocol}://${process.env.TWITCH_OAUTH_CALLBACK}`;
        axios
          .post(url)
          .then(response => {
            log.log(response);
            resolve(response);
          })
          .catch(error => {
            log.error(error);
            reject(error);
          });
      } else {
        console.log('access_token', access_token);
        resolve(access_token);
      }
    } catch (error) {
      log.error('handleTwitchAuth', error);
      reject(error);
    }
  })
)
