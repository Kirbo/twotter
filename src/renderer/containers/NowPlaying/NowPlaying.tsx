import { RootState } from 'twotter';

import React from 'react';
import { Progress } from 'antd';
import { connect, ConnectedComponent } from 'react-redux';

import store from '../../../redux/storeRenderer';
import { updateInterval } from '../../../redux/spotify/actions';
import { SpotifyState, NowPlayingState } from '../../../redux/spotify';
import { lengthFormat } from '../../lib/utils';

interface IProps {
  router: any;
  spotify: SpotifyState;
}

export const NowPlaying: React.FunctionComponent<IProps> = ({ router, spotify }) => {
  const params = router.location.query;
  const nowPlaying = spotify.nowPlaying.find((t: NowPlayingState) => t.tokenId === params.tokenId)

  if (nowPlaying) {
    let display = '';
    const tracking = `(${lengthFormat(nowPlaying.progressMs)} / ${lengthFormat(nowPlaying.durationMs)})`;

    const progress = params.progress && JSON.parse(params.progress)
      ? (
        <Progress
          percent={(nowPlaying.progressMs / nowPlaying.durationMs) * 100}
          status={nowPlaying.isPlaying ? 'active' : 'normal'}
          showInfo={false}
        />
      )
      : null;

    if (params.interval && JSON.parse(params.interval) && JSON.parse(params.interval) !== spotify.interval) {
      store.dispatch(updateInterval(JSON.parse(params.interval)));
    }

    display = params.name && JSON.parse(params.name) ? `${nowPlaying.artist} - ${nowPlaying.song}` : display;
    display = params.tracking && JSON.parse(params.tracking) ? `${display} ${tracking}` : display;

    return (
      <div className='now-playing'>
        {display}
        {progress}
      </div>
    )
  }

  return null;
}

const smart = connect(
  ({ router, spotify }: RootState) => ({ router, spotify }),
  (dispatch) => ({}),
);

export default smart(NowPlaying) as ConnectedComponent<any, any>;
