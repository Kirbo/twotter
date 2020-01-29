import { RootState } from 'twotter';

import * as React from 'react';
import { Button, Table, Input, Progress, Icon } from 'antd';
import { ConnectedComponent, connect } from 'react-redux';
import { ipcRenderer } from 'electron';

import { Current } from './Styled';
import { OBSState, connectionStatus } from '../../../redux/obs';
import { SettingsState, ServerState } from '../../../redux/settings';
import { saveServer } from '../../../redux/settings/actions';
import { requestConnect, requestDisconnect } from '../../../redux/obs/actions/connection';
import { requestScenes, switchScene } from '../../../redux/obs/actions/scenes';

import packageJson from '../../../../package.json';

import { openExternal } from '../../lib/utils';
import { DiscordState } from '../../../redux/discord';
import { SpotifyState } from '../../../redux/spotify';
import { TwitchState } from '../../../redux/twitch';

const protocol = packageJson.product.Protocol;

interface IProps {
  obs: OBSState;
  settings: SettingsState;
  discord: DiscordState;
  spotify: SpotifyState;
  twitch: TwitchState;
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
  discord,
  spotify,
  twitch,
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
      [field]: e.target.value || null,
    })
  };

  let nowPlaying: any;
  if (spotify.tokens[0]) {
    nowPlaying = spotify.tokens[0].nowPlaying;
  }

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
      <Button onClick={() => ipcRenderer.send('open-obs')}>Open OBS</Button>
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
            // const url = `https://id.twitch.tv/oauth2/authorize?client_id=${process.env.TWITCH_OAUTH_CLIENT_ID}&redirect_uri=${protocol}://${process.env.TWITCH_OAUTH_CALLBACK}&response_type=token&scope=${process.env.TWITCH_OAUTH_SCOPES}`;
            const url = `https://id.twitch.tv/oauth2/authorize?client_id=${process.env.TWITCH_OAUTH_CLIENT_ID}&redirect_uri=${protocol}://${process.env.TWITCH_OAUTH_CALLBACK}&response_type=code&scope=${process.env.TWITCH_OAUTH_SCOPES}`;
            openExternal(url);
          }}
        >
          Authorize Twitch APP
        </Button>
        <pre>{JSON.stringify(twitch, null, 2)}</pre>
      </div>

      <div>
        Discord
        <Button
          onClick={() => {
            // const url = `https://discordapp.com/api/oauth2/authorize?client_id=${process.env.DISCORD_OAUTH_CLIENT_ID}&redirect_uri=${protocol}://${process.env.DISCORD_OAUTH_CALLBACK}&response_type=token&scope=${process.env.DISCORD_OAUTH_SCOPES}`;
            // const url = `https://discordapp.com/api/oauth2/authorize?client_id=${process.env.DISCORD_OAUTH_CLIENT_ID}&redirect_uri=${protocol}://${process.env.DISCORD_OAUTH_CALLBACK}&response_type=code&scope=${process.env.DISCORD_OAUTH_SCOPES}`;
            const url = `https://discordapp.com/api/oauth2/authorize?response_type=code&client_id=${process.env.DISCORD_OAUTH_CLIENT_ID}&scope=${process.env.DISCORD_OAUTH_SCOPES}&redirect_uri=${protocol}://${process.env.DISCORD_OAUTH_CALLBACK}&prompt=none`;
            openExternal(url);
          }}
        >
          Authorize Discord APP
        </Button>
        <pre>{JSON.stringify(discord, null, 2)}</pre>
      </div>

      <div>
        Spotify
        <Button
          onClick={() => {
            // const url = `https://accounts.spotify.com/authorize?client_id=${process.env.SPOTIFY_OAUTH_CLIENT_ID}&redirect_uri=${protocol}://${process.env.SPOTIFY_OAUTH_CALLBACK}&response_type=token&scope=${process.env.SPOTIFY_OAUTH_SCOPES}`;
            const url = `https://accounts.spotify.com/authorize?client_id=${process.env.SPOTIFY_OAUTH_CLIENT_ID}&redirect_uri=${protocol}://${process.env.SPOTIFY_OAUTH_CALLBACK}&response_type=code&scope=${process.env.SPOTIFY_OAUTH_SCOPES}`;
            openExternal(url);
          }}
        >
          Authorize Spotify APP
        </Button>
        {nowPlaying && (<React.Fragment>
            <div>
              <Icon type={nowPlaying.isPlaying ? 'play-circle' : 'pause-circle'} /> {nowPlaying.artist} - {nowPlaying.song}
            </div>
            <Progress
              percent={(nowPlaying.progressMs / nowPlaying.durationMs) * 100}
              status={nowPlaying.isPlaying ? 'active' : 'normal'}
              showInfo={false}
            />
        </React.Fragment>)}
        <pre>{JSON.stringify(spotify, null, 2)}</pre>
      </div>
    </React.Fragment>
  );
};

const smart = connect(
  ({ obs, settings, discord, spotify, twitch }: RootState) => ({
    obs,
    settings,
    discord,
    spotify,
    twitch,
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
