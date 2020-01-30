import { RootState } from 'twotter';

import React from 'react';
import { Layout, Menu, Breadcrumb, Icon, Button, Input, Table } from 'antd';
import { ipcRenderer } from 'electron';
import { connect, ConnectedComponent } from 'react-redux';


import { OBSState, connectionStatus } from '../../../redux/obs';
import { ServerState, SettingsState } from '../../../redux/settings';
import { saveServer } from '../../../redux/settings/actions';
import { requestConnect, requestDisconnect } from '../../../redux/obs/actions/connection';
import { requestScenes, switchScene } from '../../../redux/obs/actions/scenes';

import { Current } from './Styled';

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

const { SubMenu } = Menu;
const { Content, Sider } = Layout;

export const PageOBS: React.FunctionComponent<IProps> = ({
  obs,
  settings,
  callConnect,
  callDisconnect,
  callRequestScenes,
  callSwitchScene,
  callSaveServer,
}) => {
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
  return (
    <>
      <Sider width={200} style={{ background: '#fff' }}>
        <Menu
          mode='inline'
          defaultSelectedKeys={['1']}
          defaultOpenKeys={['sub1']}
          style={{ height: '100%', borderRight: 0 }}
        >
          <SubMenu
            key='sub1'
            title={
              <span>
                <Icon type='user' />
                subnav 1
              </span>
            }
          >
            <Menu.Item key='1'>option1</Menu.Item>
            <Menu.Item key='2'>option2</Menu.Item>
            <Menu.Item key='3'>option3</Menu.Item>
            <Menu.Item key='4'>option4</Menu.Item>
          </SubMenu>
          <SubMenu
            key='sub2'
            title={
              <span>
                <Icon type='laptop' />
                subnav 2
              </span>
            }
          >
            <Menu.Item key='5'>option5</Menu.Item>
            <Menu.Item key='6'>option6</Menu.Item>
            <Menu.Item key='7'>option7</Menu.Item>
            <Menu.Item key='8'>option8</Menu.Item>
          </SubMenu>
          <SubMenu
            key='sub3'
            title={
              <span>
                <Icon type='notification' />
                subnav 3
              </span>
            }
          >
            <Menu.Item key='9'>option9</Menu.Item>
            <Menu.Item key='10'>option10</Menu.Item>
            <Menu.Item key='11'>option11</Menu.Item>
            <Menu.Item key='12'>option12</Menu.Item>
          </SubMenu>
        </Menu>
      </Sider>
      <Layout style={{ padding: '0 24px 24px' }}>
        <Breadcrumb style={{ margin: '16px 0' }}>
          <Breadcrumb.Item>Home</Breadcrumb.Item>
          <Breadcrumb.Item>List</Breadcrumb.Item>
          <Breadcrumb.Item>App</Breadcrumb.Item>
        </Breadcrumb>
        <Content
          style={{
            background: '#fff',
            padding: 24,
            margin: 0,
            minHeight: 280,
          }}
        >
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
        </Content>
      </Layout>
    </>
  )
}

const smart = connect(
  ({ obs, settings }: RootState) => ({ obs, settings }),
  (dispatch) => ({
    callConnect: () => dispatch(requestConnect()),
    callDisconnect: () => dispatch(requestDisconnect()),
    callRequestScenes: () => dispatch(requestScenes()),
    callSwitchScene: (sceneName: string) => dispatch(switchScene(sceneName)),
    callSaveServer: (server: ServerState) => dispatch(saveServer(server)),
  }),
);

export default smart(PageOBS) as ConnectedComponent<any, any>;
