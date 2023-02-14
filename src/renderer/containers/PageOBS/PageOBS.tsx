import {
  Breadcrumb,
  Button,
  Input,
  InputNumber,
  Layout,
  Radio,
  Select,
  Table,
} from 'antd'
import { ipcRenderer } from 'electron'
import React from 'react'
import { connect, ConnectedComponent } from 'react-redux'
import { RootState } from 'twotter'
import { debounce } from '../../../helpers/utils'
import { connectionStatus, OBSState, Scene } from '../../../redux/obs'
import {
  requestConnect,
  requestDisconnect,
} from '../../../redux/obs/actions/connection'
import { requestScenes, switchScene } from '../../../redux/obs/actions/scenes'
import {
  addSetting,
  ISceneSetting,
  saveSetting,
  ServerState,
  SettingsState,
} from '../../../redux/settings'
import { saveServer } from '../../../redux/settings/actions'
import { TwitchState } from '../../../redux/twitch'
import { Category, Current, Setting } from './Styled'

interface IProps {
  obs: OBSState
  settings: SettingsState
  twitch: TwitchState
  callConnect: any
  callDisconnect: any
  callRequestScenes: any
  callSwitchScene: any
  callSaveServer: any
  callAddSetting: any
  callSaveSetting: any
}

interface ISceneRow {
  name: string
}

// const { SubMenu } = Menu
const {
  Content,
  // Sider
} = Layout
const { Option } = Select

export const PageOBS: React.FunctionComponent<IProps> = ({
  obs,
  settings,
  twitch,
  callConnect,
  callDisconnect,
  callRequestScenes,
  callSwitchScene,
  callSaveServer,
  callAddSetting,
  callSaveSetting,
}) => {
  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) =>
        text === obs.currentScene ? <Current>{text}</Current> : text,
    },
    {
      title: 'Twitch Account',
      dataIndex: 'twitchAccount',
      render: (text: string, { name }: Scene) => {
        const currentSetting = settings.scenes.find(
          ({ sceneName }: ISceneSetting) => sceneName === name
        )

        return (
          <Select
            style={{ width: 200 }}
            defaultValue={currentSetting?.twitchId}
            allowClear
            onChange={(value: string) => {
              onTwitchAccountChange({
                sceneName: name,
                twitchId: value,
              })
            }}
          >
            {twitch.tokens?.map(({ id, name }) => (
              <Option value={id} key={id}>
                {name}
              </Option>
            ))}
          </Select>
        )
      },
    },
    {
      title: 'Title',
      dataIndex: 'title',
      render: (text: string, { name }: Scene) => {
        const currentSetting = settings.scenes.find(
          ({ sceneName }: ISceneSetting) => sceneName === name
        )

        return (
          <Input
            value={currentSetting?.title}
            onChange={({ target }) => {
              onTitleChange({
                sceneName: name,
                title: target.value,
              })
            }}
          />
        )
      },
    },
    {
      title: 'Category',
      dataIndex: 'category',
      render: (text: string, { name }: Scene) => {
        const currentSetting = settings.scenes.find(
          ({ sceneName }: ISceneSetting) => sceneName === name
        )

        return (
          <Input
            value={currentSetting?.category}
            onChange={({ target }) => {
              onCategoryChange({
                sceneName: name,
                category: target.value,
              })
            }}
          />
        )
      },
    },
  ]

  const setServer = (field: string) => (e: any) => {
    callSaveServer({
      ...settings.server,
      [field]: e.target.value || null,
    })
  }

  const onTitleChange = ({
    sceneName,
    title,
  }: {
    sceneName: string
    title: string
  }) => {
    const currentSetting = settings.scenes.find(
      (s: any) => s.sceneName === obs.currentScene
    )
    const callback = currentSetting ? callSaveSetting : callAddSetting
    callback({
      twitchId: currentSetting?.twitchId,
      sceneName,
      category: currentSetting?.category,
      title,
    })
  }

  const onCategoryChange = ({
    sceneName,
    category,
  }: {
    sceneName: string
    category: string
  }) => {
    const currentSetting = settings.scenes.find(
      (s: any) => s.sceneName === obs.currentScene
    )
    const callback = currentSetting ? callSaveSetting : callAddSetting
    callback({
      twitchId: currentSetting?.twitchId,
      sceneName,
      title: currentSetting?.title,
      category,
    })
  }

  const onTwitchAccountChange = ({
    sceneName,
    twitchId,
  }: {
    sceneName: string
    twitchId: string
  }) => {
    const currentSetting = settings.scenes.find(
      (s: any) => s.sceneName === obs.currentScene
    )
    const callback = currentSetting ? callSaveSetting : callAddSetting
    callback({
      sceneName,
      title: currentSetting?.title,
      category: currentSetting?.category,
      twitchId,
    })
  }

  return (
    <>
      {/* <Sider width={200} style={{ background: '#fff' }}>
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
      </Sider> */}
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
            {obs.connection.status !== connectionStatus.CONNECTED ? null : (
              <React.Fragment>
                , recording: {obs.recording.status}, streaming:{' '}
                {obs.streaming.status}
              </React.Fragment>
            )}
          </div>
          <div>
            <div>
              Host:{' '}
              <Input
                placeholder='Host'
                allowClear
                onChange={setServer('host')}
                value={settings.server.host}
              />
            </div>
            <div>
              Port:{' '}
              <Input
                placeholder='Port'
                allowClear
                onChange={setServer('port')}
                value={settings.server.port}
              />
            </div>
            <div>
              Password:{' '}
              <Input
                placeholder='Password'
                allowClear
                onChange={setServer('password')}
                value={settings.server.password}
              />
            </div>
          </div>
          <Button onClick={() => ipcRenderer.send('open-obs')}>Open OBS</Button>
          {obs.connection.status !== connectionStatus.CONNECTED ? (
            <Button onClick={() => callConnect()}>Connect</Button>
          ) : null}
          {obs.connection.status === connectionStatus.CONNECTED ? (
            <React.Fragment>
              <Button onClick={() => callDisconnect()}>Disconnect</Button>

              <Button onClick={() => callRequestScenes()}>Get Scenes</Button>

              <Table
                dataSource={obs.scenes}
                columns={columns}
                rowKey='name'
                onRow={({ name }: ISceneRow) => {
                  return {
                    onClick: () => {
                      if (
                        obs.connection.status === connectionStatus.CONNECTED
                      ) {
                        callSwitchScene(name)
                      }
                    },
                  }
                }}
              />

              <Category>
                <h1>AFK Settings</h1>
                <Setting>
                  AFK Time delay
                  <InputNumber
                    placeholder="Duration to consider you're away from keyboard"
                    min={10}
                    max={30 * 60}
                    onChange={value => {
                      debounce(
                        callSaveSetting({
                          afk: {
                            ...settings.afk,
                            time: value,
                          },
                        })
                      )
                    }}
                    defaultValue={settings.afk.time}
                  />
                </Setting>
                <Setting>
                  Toggle AFK group visibility:
                  <Radio.Group
                    defaultValue={settings.afk.toggleGroup}
                    buttonStyle='solid'
                    onChange={e => {
                      callSaveSetting({
                        afk: {
                          ...settings.afk,
                          toggleGroup: e.target.value,
                        },
                      })
                    }}
                  >
                    <Radio.Button value={true}>Enabled</Radio.Button>
                    <Radio.Button value={false}>Disabled</Radio.Button>
                  </Radio.Group>
                </Setting>
              </Category>
            </React.Fragment>
          ) : null}
        </Content>
      </Layout>
    </>
  )
}

const smart = connect(
  ({ obs, settings, twitch }: RootState) => ({ obs, settings, twitch }),
  dispatch => ({
    callConnect: () => dispatch(requestConnect()),
    callDisconnect: () => dispatch(requestDisconnect()),
    callRequestScenes: () => dispatch(requestScenes()),
    callSwitchScene: (sceneName: string) => dispatch(switchScene(sceneName)),
    callSaveServer: (server: ServerState) => dispatch(saveServer(server)),
    callAddSetting: (setting: object) => dispatch(addSetting(setting)),
    callSaveSetting: (setting: object) => dispatch(saveSetting(setting)),
  })
)

export default smart(PageOBS) as ConnectedComponent<any, any>
