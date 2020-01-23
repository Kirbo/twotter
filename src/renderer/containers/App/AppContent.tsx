import { RootState } from 'twitcher';

import * as React from 'react';
import { Button, Table } from 'antd';
import { ConnectedComponentClass, connect } from 'react-redux';

import { Current } from './Styled';
import { OBSState, connectionStatus } from '../../../redux/obs';
import { requestConnect, requestDisconnect } from '../../../redux/obs/actions/connection';
import { requestScenes, switchScene } from '../../../redux/obs/actions/scenes';

interface IProps {
  obs: OBSState;
  callConnect: any;
  callDisconnect: any;
  callRequestScenes: any;
  callSwitchScene: any;
}

interface ISceneRow {
  name: string;
}

const App: React.FunctionComponent<IProps> = ({ obs, callConnect, callDisconnect, callRequestScenes, callSwitchScene }): JSX.Element => {
  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => text === obs.currentScene ? <Current>{text}</Current> : text,
    },
  ];

  return (
    <React.Fragment>
      <div>
        connection: {obs.connection}
      </div>
      {obs.connection !== connectionStatus.CONNECTED ? <Button onClick={() => callConnect()}>Connect</Button> : null}
      {obs.connection === connectionStatus.CONNECTED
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
                    if (obs.connection === connectionStatus.CONNECTED) {
                      callSwitchScene(name);
                    }
                  },
                };
              }}
            />
          </React.Fragment>
        )
        : null}
    </React.Fragment>
  );
};

const smart = connect(
  ({ obs }: RootState) => ({
    obs,
  }),
  (dispatch) => ({
    callConnect: () => dispatch(requestConnect()),
    callDisconnect: () => dispatch(requestDisconnect()),
    callRequestScenes: () => dispatch(requestScenes()),
    callSwitchScene: (sceneName: string) => dispatch(switchScene(sceneName)),
  }),
);

export default smart(App) as ConnectedComponentClass<any, any>;
