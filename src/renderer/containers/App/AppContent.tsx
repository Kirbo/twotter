import { RootState } from 'twitcher';

import * as React from 'react';
import { Button } from 'antd';
import { ConnectedComponentClass, connect } from 'react-redux';

import { OBSState } from '../../../redux/obs';
import { requestConnect, requestDisconnect } from '../../../redux/obs/actions/connection';
import { requestScenes } from '../../../redux/obs/actions/scenes';

interface IProps {
  obs: OBSState;
  callConnect: any;
  callDisconnect: any;
  callRequestScenes: any;
}

const App: React.FunctionComponent<IProps> = ({ obs, callConnect, callDisconnect, callRequestScenes }): JSX.Element => (
  <React.Fragment>
    <div>
      connection: {obs.connection}
    </div>
    <Button onClick={() => callConnect()}>Connect</Button>
    <Button onClick={() => callDisconnect()}>Disconnect</Button>

    <Button onClick={() => callRequestScenes()}>
      Get Scenes
    </Button>

    <pre>Current scene: {obs.currentScene}</pre>
    <pre>Scenes: {JSON.stringify(obs.scenes, null, 2)}</pre>
  </React.Fragment>
);

const smart = connect(
  ({ obs }: RootState) => ({
    obs,
  }),
  (dispatch) => ({
    callConnect: () => dispatch(requestConnect()),
    callDisconnect: () => dispatch(requestDisconnect()),
    callRequestScenes: () => dispatch(requestScenes()),
  }),
);

export default smart(App) as ConnectedComponentClass<any, any>;
