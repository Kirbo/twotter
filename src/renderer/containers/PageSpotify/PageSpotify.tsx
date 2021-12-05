import {
  Breadcrumb,
  Button,
  Icon,
  Layout,
  Menu,
  Progress,
  Select,
  Table,
} from 'antd';
import React from 'react';
import { connect, ConnectedComponent } from 'react-redux';
import { ReduxActionUpdate, RootState } from 'twotter';
import packageJson from '../../../../package.json';
import {
  SpotifySetting,
  SpotifyState,
  updateAuthentication,
} from '../../../redux/spotify';
import { WebhookSetting, WebhookState } from '../../../redux/webhook';
import { lengthFormat, openExternal } from '../../lib/utils';

const protocol = packageJson.product.Protocol;

interface IProps {
  spotify: SpotifyState;
  webhook: WebhookState;
  handleUpdateAuthentication: (value: SpotifySetting) => ReduxActionUpdate;
}

const { SubMenu } = Menu;
const { Content, Sider } = Layout;
const { Option } = Select;

const columns = (
  updateAuthentication: (value: SpotifySetting) => ReduxActionUpdate,
  webhooks: WebhookSetting[]
) => [
  {
    title: 'Name',
    dataIndex: 'name',
    render: (text: string) => <a>{text}</a>,
  },
  {
    title: 'Webhook',
    dataIndex: 'webhook',
    render: (text: string, record: SpotifySetting) => (
      <Select
        style={{ width: 200 }}
        defaultValue={text}
        onChange={(value: string) => {
          updateAuthentication({
            ...record,
            webhook: value,
          });
        }}
      >
        <Option value={undefined}>- None -</Option>
        {webhooks.map((webhook: WebhookSetting) => (
          <Option value={webhook.id} key={webhook.id}>
            {webhook.name}
          </Option>
        ))}
      </Select>
    ),
  },
];

export const PageOBS: React.FunctionComponent<IProps> = ({
  spotify,
  webhook,
  handleUpdateAuthentication,
}) => (
  <>
    <Sider width={200} style={{ background: '#fff' }}>
      <Menu
        mode="inline"
        defaultSelectedKeys={['1']}
        defaultOpenKeys={['sub1']}
        style={{ height: '100%', borderRight: 0 }}
      >
        <SubMenu
          key="sub1"
          title={
            <span>
              <Icon type="user" />
              subnav 1
            </span>
          }
        >
          <Menu.Item key="1">option1</Menu.Item>
          <Menu.Item key="2">option2</Menu.Item>
          <Menu.Item key="3">option3</Menu.Item>
          <Menu.Item key="4">option4</Menu.Item>
        </SubMenu>
        <SubMenu
          key="sub2"
          title={
            <span>
              <Icon type="laptop" />
              subnav 2
            </span>
          }
        >
          <Menu.Item key="5">option5</Menu.Item>
          <Menu.Item key="6">option6</Menu.Item>
          <Menu.Item key="7">option7</Menu.Item>
          <Menu.Item key="8">option8</Menu.Item>
        </SubMenu>
        <SubMenu
          key="sub3"
          title={
            <span>
              <Icon type="notification" />
              subnav 3
            </span>
          }
        >
          <Menu.Item key="9">option9</Menu.Item>
          <Menu.Item key="10">option10</Menu.Item>
          <Menu.Item key="11">option11</Menu.Item>
          <Menu.Item key="12">option12</Menu.Item>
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
        Spotify
        <Button
          onClick={() => {
            const url = `https://accounts.spotify.com/authorize?client_id=${process.env.SPOTIFY_OAUTH_CLIENT_ID}&redirect_uri=${protocol}://${process.env.SPOTIFY_OAUTH_CALLBACK}&response_type=code&scope=${process.env.SPOTIFY_OAUTH_SCOPES}`;
            openExternal(url);
          }}
        >
          Authorize Spotify APP
        </Button>
        <div>
          {spotify.nowPlaying.map((nowPlaying) => {
            const token = spotify.tokens.find(
              (t: SpotifySetting) => t.id === nowPlaying.tokenId
            ) || { id: '', name: '' };
            return (
              <div key={token.id}>
                {token.name}
                <Icon
                  type={nowPlaying.isPlaying ? 'play-circle' : 'pause-circle'}
                />
                {nowPlaying.artist} - {nowPlaying.song} (
                {lengthFormat(nowPlaying.progressMs)} /{' '}
                {lengthFormat(nowPlaying.durationMs)})
                <Progress
                  percent={
                    (nowPlaying.progressMs / nowPlaying.durationMs) * 100
                  }
                  status={nowPlaying.isPlaying ? 'active' : 'normal'}
                  showInfo={false}
                />
                url: http://localhost/overlay#/now-playing?tokenId=
                {nowPlaying.tokenId}
                &name=true&tracking=true&progress=true&interval=1
              </div>
            );
          })}
          <pre>
            spotify.nowPlaying: {JSON.stringify(spotify.nowPlaying, null, 2)}
          </pre>
          <pre>spotify.tokens: {JSON.stringify(spotify.tokens, null, 2)}</pre>
        </div>
        <Table
          columns={columns(handleUpdateAuthentication, webhook.webhooks)}
          rowKey="id"
          dataSource={spotify.tokens}
        />
      </Content>
    </Layout>
  </>
);

const smart = connect(
  ({ spotify, webhook }: RootState) => ({ spotify, webhook }),
  (dispatch) => ({
    handleUpdateAuthentication: (payload: SpotifySetting) =>
      dispatch(updateAuthentication(payload)),
  })
);

export default smart(PageOBS) as ConnectedComponent<any, any>;
