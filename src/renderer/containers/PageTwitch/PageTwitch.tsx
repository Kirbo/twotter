import { Breadcrumb, Button, Icon, Layout, Table } from 'antd'
import React from 'react'
import { connect, ConnectedComponent } from 'react-redux'
import { ReduxActionUpdate, RootState } from 'twotter'
// import packageJson from '../../../../package.json'
import {
  removeAuthentication,
  TwitchSetting,
  TwitchState,
} from '../../../redux/twitch'
import { openExternal } from '../../lib/utils'

// const protocol = packageJson.product.Protocol

interface IProps {
  twitch: TwitchState
  handleRemoveAccount: (token: TwitchSetting) => ReduxActionUpdate
}

// const { SubMenu } = Menu
const {
  Content,
  // Sider
} = Layout

const columns = (
  twitchTokens: TwitchSetting[],
  removeAuthentication: (token: TwitchSetting) => ReduxActionUpdate
) => [
  {
    title: 'Name',
    dataIndex: 'name',
  },
  {
    title: 'Actions',
    dataIndex: 'id',
    render: (text: string, record: TwitchSetting) => (
      <Button onClick={() => removeAuthentication(record)}>
        <Icon type='delete' />
      </Button>
    ),
  },
]

export const PageTwitch: React.FunctionComponent<IProps> = ({
  twitch,
  handleRemoveAccount,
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
        Twitch
        <Button
          onClick={() => {
            const url = `https://id.twitch.tv/oauth2/authorize?client_id=${process.env.TWITCH_OAUTH_CLIENT_ID}&redirect_uri=${process.env.TWITCH_OAUTH_CALLBACK_TEMPORARY}&response_type=code&scope=${process.env.TWITCH_OAUTH_SCOPES}`
            openExternal(url)
          }}
        >
          Authorize Twitch APP
        </Button>
        <Table
          columns={columns(twitch.tokens, handleRemoveAccount)}
          rowKey='id'
          dataSource={twitch.tokens}
        />
      </Content>
    </Layout>
  </>
)

const smart = connect(
  ({ twitch }: RootState) => ({ twitch }),
  dispatch => ({
    handleRemoveAccount: (token: TwitchSetting) =>
      dispatch(removeAuthentication(token)),
  })
)

export default smart(PageTwitch) as ConnectedComponent<any, any>
