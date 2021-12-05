import PageDiscord from './containers/PageDiscord/PageDiscord';
import PageOBS from './containers/PageOBS/PageOBS';
import PageSpotify from './containers/PageSpotify/PageSpotify';
import PageTwitch from './containers/PageTwitch/PageTwitch';
import PageWebhooks from './containers/PageWebhooks/PageWebhooks';

export const rootMenu = [
  {
    key: 'obs',
    name: 'OBS',
    component: PageOBS,
    initial: true,
  },
  {
    key: 'discord',
    name: 'Discord',
    component: PageDiscord,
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
  {
    key: 'webhooks',
    name: 'Webhooks',
    component: PageWebhooks,
  },
];

export default rootMenu;
