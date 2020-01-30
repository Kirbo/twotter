import PageOBS from './containers/PageOBS/PageOBS';
import PageTwitch from './containers/PageTwitch/PageTwitch';
import PageSpotify from './containers/PageSpotify/PageSpotify';

export const rootMenu = [
  {
    key: 'obs',
    path: '/',
    name: 'OBS',
    component: PageOBS,
    exact: true,
  },
  {
    key: 'twitch',
    path: '/twitch',
    name: 'Twitch',
    component: PageTwitch,
  },
  {
    key: 'spotify',
    path: '/spotify',
    name: 'Spotify',
    component: PageSpotify,
  },
];

export default rootMenu;
