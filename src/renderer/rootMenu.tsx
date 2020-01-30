import PageOBS from './containers/PageOBS/PageOBS';
import PageTwitch from './containers/PageTwitch/PageTwitch';
import PageSpotify from './containers/PageSpotify/PageSpotify';

export const rootMenu = [
  {
    key: 'obs',
    name: 'OBS',
    component: PageOBS,
    initial: true,
  },
  {
    key: 'twitch',
    name: 'Twitch',
    component: PageTwitch,
  },
  {
    key: 'spotify',
    name: 'Spotify',
    component: PageSpotify,
  },
];

export default rootMenu;
