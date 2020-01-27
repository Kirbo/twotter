import url from 'url';

import { handleTwitchAuth } from '../Auth/Twitch';

import packageJson from '../../../../package.json';

const protocol = packageJson.product.Protocol;

export const handleOpenUrl = (uri: string) => (
  new Promise((resolve, reject) => {
    const { hostname } = url.parse(uri);

    if (hostname === 'twitch') {
      handleTwitch(uri)
        .then(response => resolve(response))
        .catch(error => reject(error))
    } else {
      resolve();
    }
  })
)

const handleTwitch = (uri: string) => (
  new Promise((resolve, reject) => {
    const { path } = url.parse(uri);
    const authPath = url.parse(`${protocol}://${process.env.TWITCH_OAUTH_CALLBACK}`).path;

    if (path === authPath) {
      handleTwitchAuth(uri)
        .then(response => resolve(response))
        .catch(error => reject(error))
    } else {
      resolve();
    }
  })
)
