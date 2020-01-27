import { RootState } from 'twotter';

import * as React from 'react';
import { Button, Table, Input } from 'antd';
import { ConnectedComponent, connect } from 'react-redux';

import { Current } from './Styled';
import { OBSState, connectionStatus } from '../../../redux/obs';
import { SettingsState, ServerState } from '../../../redux/settings';
import { saveServer } from '../../../redux/settings/actions';
import { requestConnect, requestDisconnect } from '../../../redux/obs/actions/connection';
import { requestScenes, switchScene } from '../../../redux/obs/actions/scenes';

import packageJson from '../../../../package.json';

import { openExternal } from '../../lib/utils';

const protocol = packageJson.product.Protocol;

interface IProps {
  obs: OBSState;
  settings: SettingsState;
  callConnect: any;
  callDisconnect: any;
  callRequestScenes: any;
  callSwitchScene: any;
  callSaveServer: any;
}

interface ISceneRow {
  name: string;
}

const App: React.FunctionComponent<IProps> = ({
  obs,
  settings,
  callConnect,
  callDisconnect,
  callRequestScenes,
  callSwitchScene,
  callSaveServer,
}): JSX.Element => {
  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => text === obs.currentScene ? <Current>{text}</Current> : text,
    },
  ];

  const setServer = (field: string) => (e: any) => {
    callSaveServer({
      ...settings.server,
      [field]: e.target.value || null,
    })
  };

  return (
    <React.Fragment>
      <div>
        connection: {obs.connection.status}
        {obs.connection.status !== connectionStatus.CONNECTED
          ? null
          : (
            <React.Fragment>
              , recording: {obs.recording.status}
              , streaming: {obs.streaming.status}
            </React.Fragment>
          )
        }
      </div>
      <div>
        <div>
          Host: <Input placeholder='Host' allowClear onChange={setServer('host')} value={settings.server.host} />
        </div>
        <div>
          Port: <Input placeholder='Port' allowClear onChange={setServer('port')} value={settings.server.port} />
        </div>
        <div>
          Password: <Input placeholder='Password' allowClear onChange={setServer('password')} value={settings.server.password} />
        </div>
      </div>
      {obs.connection.status !== connectionStatus.CONNECTED ? <Button onClick={() => callConnect()}>Connect</Button> : null}
      {obs.connection.status === connectionStatus.CONNECTED
        ? (
          <React.Fragment>
            <Button onClick={() => callDisconnect()}>Disconnect</Button>

            <Button onClick={() => callRequestScenes()}>
              Get Scenes
            </Button>

            <Table
              dataSource={obs.scenes}
              columns={columns}
              rowKey='name'
              onRow={({ name }: ISceneRow) => {
                return {
                  onClick: () => {
                    if (obs.connection.status === connectionStatus.CONNECTED) {
                      callSwitchScene(name);
                    }
                  },
                };
              }}
            />
          </React.Fragment>
        )
        : null}

        <div>
          Twitch
          <Button
          onClick={() => {
            const url = `https://id.twitch.tv/oauth2/authorize?client_id=${process.env.TWITCH_OAUTH_CLIENT_ID}&redirect_uri=${protocol}://${process.env.TWITCH_OAUTH_CALLBACK}&response_type=token&scope=${process.env.TWITCH_OAUTH_SCOPES}`;
            console.log('button url', url);
            openExternal(url);
          }}
          >
            Authorize Twitch APP
          </Button>
        </div>
    </React.Fragment>
  );
};

const smart = connect(
  ({ obs, settings }: RootState) => ({
    obs,
    settings,
  }),
  (dispatch) => ({
    callConnect: () => dispatch(requestConnect()),
    callDisconnect: () => dispatch(requestDisconnect()),
    callRequestScenes: () => dispatch(requestScenes()),
    callSwitchScene: (sceneName: string) => dispatch(switchScene(sceneName)),
    callSaveServer: (server: ServerState) => dispatch(saveServer(server)),
  }),
);

export default smart(App) as ConnectedComponent<any, any>;
