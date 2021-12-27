import { Breadcrumb, Button, Layout, Select, Switch } from 'antd'
import React from 'react'
import { connect, ConnectedComponent } from 'react-redux'
import { ReduxActionUpdate, RootState } from 'twotter'
import packageJson from '../../../../package.json'
import { SocketConnectionStatuses } from '../../../redux/socket'
import {
  NowPlayingHideEffect,
  NowPlayingHideEffects,
  NowPlayingSettings,
  SpotifySetting,
  SpotifyState,
  updateTokenSettings,
} from '../../../redux/spotify'
import { lengthFormat, openExternal } from '../../lib/utils'
import { NowPlaying } from '../Overlay/NowPlaying/NowPlaying'
import { HelperText, Overscan, Screen } from './Styled'

const protocol = packageJson.product.Protocol

interface IProps {
  spotify: SpotifyState
  handleUpdateTokenSettings: (token: SpotifySetting) => ReduxActionUpdate
}

const { Option } = Select
// const { SubMenu } = Menu
const {
  Content,
  //  Sider
} = Layout

export const PageOBS: React.FunctionComponent<IProps> = ({
  spotify,
  handleUpdateTokenSettings,
}) => (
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
        Spotify
        <Button
          onClick={() => {
            const url = `https://accounts.spotify.com/authorize?client_id=${process.env.SPOTIFY_OAUTH_CLIENT_ID}&redirect_uri=${protocol}://${process.env.SPOTIFY_OAUTH_CALLBACK}&response_type=code&scope=${process.env.SPOTIFY_OAUTH_SCOPES}`
            openExternal(url)
          }}
        >
          Authorize Spotify APP
        </Button>
        <div>
          {spotify?.nowPlaying?.map(nowPlaying => {
            const token = spotify.tokens.find(
              (t: SpotifySetting) => t.id === nowPlaying.tokenId
            )

            if (!token) {
              return
            }

            const {
              name = 'true',
              tracking = 'true',
              progress = 'true',
              interval = '1',
              hideEffect = 'slideDown',
            } = token?.nowPlayingSettings || {}

            return (
              <div key={token.id}>
                {token.name} listening on Spotify: {nowPlaying.artist} -{' '}
                {nowPlaying.song} ({lengthFormat(nowPlaying.progressMs)} /{' '}
                {lengthFormat(nowPlaying.durationMs)})
                <div>
                  <h1>Modifications:</h1>

                  <div>
                    Show song name:{' '}
                    <Switch
                      defaultChecked={JSON.parse(
                        `${token.nowPlayingSettings.name || true}`
                      )}
                      onChange={(value: boolean) => {
                        handleUpdateTokenSettings({
                          ...token,
                          nowPlayingSettings: {
                            ...token.nowPlayingSettings,
                            name: `${value}`,
                          },
                        })
                      }}
                    />
                  </div>
                  <div>
                    Show progress bar:{' '}
                    <Switch
                      defaultChecked={JSON.parse(
                        `${token.nowPlayingSettings.progress || true}`
                      )}
                      onChange={(value: boolean) => {
                        handleUpdateTokenSettings({
                          ...token,
                          nowPlayingSettings: {
                            ...token.nowPlayingSettings,
                            progress: `${value}`,
                          },
                        })
                      }}
                    />
                  </div>
                  <div>
                    Show time elapsed/song length:{' '}
                    <Switch
                      defaultChecked={JSON.parse(
                        `${token.nowPlayingSettings.tracking || true}`
                      )}
                      onChange={(value: boolean) => {
                        handleUpdateTokenSettings({
                          ...token,
                          nowPlayingSettings: {
                            ...token.nowPlayingSettings,
                            tracking: `${value}`,
                          },
                        })
                      }}
                    />
                  </div>
                  <div>
                    Hide Effect:{' '}
                    <Select
                      style={{ width: 200 }}
                      defaultValue={
                        token.nowPlayingSettings.hideEffect ||
                        NowPlayingHideEffects.SLIDE_DOWN
                      }
                      onChange={(value: string) => {
                        handleUpdateTokenSettings({
                          ...token,
                          nowPlayingSettings: {
                            ...token.nowPlayingSettings,
                            hideEffect: value as NowPlayingHideEffect,
                          },
                        })
                      }}
                    >
                      {Object.entries(NowPlayingHideEffects).map(
                        ([key, value]) => (
                          <Option key={key} value={value}>
                            {value}
                          </Option>
                        )
                      )}
                    </Select>
                  </div>
                </div>
                <Overscan>
                  <HelperText position='top'>hidden</HelperText>
                  <HelperText position='bottom'>hidden</HelperText>
                  <HelperText position='left'>hidden</HelperText>
                  <HelperText position='right'>hidden</HelperText>
                  <Screen>
                    <HelperText position='middle'>visible</HelperText>
                    <NowPlaying
                      params={{
                        tokenId: nowPlaying.tokenId,
                        name,
                        tracking,
                        progress,
                        interval,
                        hideEffect,
                      }}
                      spotify={spotify}
                      nowPlaying={nowPlaying}
                      socket={{
                        status: SocketConnectionStatuses.CONNECTED,
                      }}
                    />
                  </Screen>
                </Overscan>
                <div>
                  url:
                  <p>
                    http://localhost/overlay#/now-playing?tokenId=
                    {nowPlaying.tokenId}
                    &name={name}&tracking={tracking}&progress={progress}
                    &interval=
                    {interval}&hideEffect={hideEffect}
                  </p>
                </div>
              </div>
            )
          })}
          <pre>
            spotify.nowPlaying:{' '}
            {JSON.stringify(spotify?.nowPlaying || [], null, 2)}
          </pre>
          <pre>spotify.tokens: {JSON.stringify(spotify.tokens, null, 2)}</pre>
        </div>
      </Content>
    </Layout>
  </>
)

const smart = connect(
  (
    { spotify, webhook }: RootState,
    { params }: { params: NowPlayingSettings }
  ) => ({ spotify, webhook, params }),
  dispatch => ({
    handleUpdateTokenSettings: (token: SpotifySetting) =>
      dispatch(updateTokenSettings(token)),
  })
)

export default smart(PageOBS) as ConnectedComponent<any, any>
