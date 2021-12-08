import url from 'url';
import packageJson from '../../../../package.json';
import { handleDiscordAuth } from '../Auth/Discord';
import { handleSpotifyAuth } from '../Auth/Spotify';
import { handleTwitchAuth } from '../Auth/Twitch';

const protocol = packageJson.product.Protocol;

export const handleOpenUrl = (uri: string) =>
  new Promise((resolve, reject) => {
    const { hostname } = url.parse(uri);

    if (hostname === 'twitch') {
      handleTwitch(uri)
        .then((response) => resolve(response))
        .catch((error) => reject(error));
    } else if (hostname === 'discord') {
      handleDiscord(uri)
        .then((response) => resolve(response))
        .catch((error) => reject(error));
    } else if (hostname === 'spotify') {
      handleSpotify(uri)
        .then((response) => resolve(response))
        .catch((error) => reject(error));
    } else {
      resolve();
    }
  });

const handleTwitch = (uri: string) =>
  new Promise((resolve, reject) => {
    const { pathname } = url.parse(uri);
    const authPath = url.parse(
      `${protocol}://${process.env.TWITCH_OAUTH_CALLBACK}`
    ).pathname;

    if (pathname === authPath) {
      handleTwitchAuth(uri)
        .then((response) => resolve(response))
        .catch((error) => reject(error));
    } else {
      resolve();
    }
  });

const handleDiscord = (uri: string) =>
  new Promise((resolve, reject) => {
    const { pathname } = url.parse(uri);
    const authPath = url.parse(
      `${protocol}://${process.env.DISCORD_OAUTH_CALLBACK}`
    ).pathname;

    if (pathname === authPath) {
      handleDiscordAuth(uri)
        .then((response) => resolve(response))
        .catch((error) => reject(error));
    } else {
      resolve();
    }
  });

const handleSpotify = (uri: string) =>
  new Promise((resolve, reject) => {
    const { pathname } = url.parse(uri);
    const authPath = url.parse(
      `${protocol}://${process.env.SPOTIFY_OAUTH_CALLBACK}`
    ).pathname;

    if (pathname === authPath) {
      handleSpotifyAuth(uri)
        .then((response) => resolve(response))
        .catch((error) => reject(error));
    } else {
      resolve();
    }
  });
