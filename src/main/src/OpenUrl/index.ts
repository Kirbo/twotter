import url from 'url';

import { handleDiscordAuth } from '../Auth/Discord';
import { handleSpotifyAuth } from '../Auth/Spotify';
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
    } else if (hostname === 'discord') {
      handleDiscord(uri)
        .then(response => resolve(response))
        .catch(error => reject(error))
    } else if (hostname === 'spotify') {
      handleSpotify(uri)
        .then(response => resolve(response))
        .catch(error => reject(error))
    } else {
      resolve();
    }
  })
)

const handleTwitch = (uri: string) => (
  new Promise((resolve, reject) => {
    const { pathname } = url.parse(uri);
    const authPath = url.parse(`${protocol}://${process.env.TWITCH_OAUTH_CALLBACK}`).pathname;

    console.log(`twitch ${pathname} === ${authPath}`)

    if (pathname === authPath) {
      console.log('twitch auth');
      handleTwitchAuth(uri)
        .then(response => resolve(response))
        .catch(error => reject(error))
    } else {
      resolve();
    }
  })
)

const handleDiscord = (uri: string) => (
  new Promise((resolve, reject) => {
    const { pathname } = url.parse(uri);
    const authPath = url.parse(`${protocol}://${process.env.DISCORD_OAUTH_CALLBACK}`).pathname;

    console.log(`discord ${pathname} === ${authPath}`)

    if (pathname === authPath) {
      console.log('discord auth');
      handleDiscordAuth(uri)
        .then(response => resolve(response))
        .catch(error => reject(error))
    } else {
      resolve();
    }
  })
)

const handleSpotify = (uri: string) => (
  new Promise((resolve, reject) => {
    const { pathname } = url.parse(uri);
    const authPath = url.parse(`${protocol}://${process.env.SPOTIFY_OAUTH_CALLBACK}`).pathname;

    console.log(`spotify ${pathname} === ${authPath}`)

    if (pathname === authPath) {
      console.log('spotify auth');
      handleSpotifyAuth(uri)
        .then(response => resolve(response))
        .catch(error => reject(error))
    } else {
      resolve();
    }
  })
)
