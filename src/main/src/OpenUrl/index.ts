import url from 'url';

import { handleTwitchAuth } from '../Auth/Twitch';

import packageJson from '../../../../package.json';

const protocol = packageJson.product.Protocol;

export const handleOpenUrl = (store: any, uri: string) => (
  new Promise((resolve, reject) => {
    const { hostname } = url.parse(uri);

    if (hostname === 'twitch') {
      handleTwitch(store, uri)
        .then(response => resolve(response))
        .catch(error => reject(error))
    } else {
      resolve();
    }
  })
)

const handleTwitch = (store: any, uri: string) => (
  new Promise((resolve, reject) => {
    const { path } = url.parse(uri);
    const authPath = url.parse(`${protocol}://${process.env.TWITCH_OAUTH_CALLBACK}`).path;

    if (path === authPath) {
      handleTwitchAuth(store, uri)
        .then(response => resolve(response))
        .catch(error => reject(error))
    } else {
      resolve();
    }
  })
)
