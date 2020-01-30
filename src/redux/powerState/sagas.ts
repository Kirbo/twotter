import { select } from 'redux-saga/effects';
import { preventedPowerStates } from '.';

// import { requestDiscordRefreshToken } from '../../main/src/Auth/Discord';
import { requestSpotifyRefreshToken } from '../../main/src/Auth/Spotify';
import { requestTwitchRefreshToken } from '../../main/src/Auth/Twitch';

export function* refreshTokens() {
  const store = yield select();
  if (!preventedPowerStates(store.powerState)) {
    // store.discord.tokens.forEach(requestDiscordRefreshToken);
    store.spotify.tokens.forEach(requestSpotifyRefreshToken);
    store.twitch.tokens.forEach(requestTwitchRefreshToken);
  }
}
