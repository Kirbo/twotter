import { RootState } from 'twotter';

import React from 'react';
import { Layout, Menu, Breadcrumb, Icon, Button } from 'antd';

// import packageJson from '../../../../package.json';
import { DiscordState } from '../../../redux/discord';
import { openExternal } from '../../lib/utils';
import { connect, ConnectedComponent } from 'react-redux';
// const protocol = packageJson.product.Protocol;

interface IProps {
  discord: DiscordState;
}

const { SubMenu } = Menu;
const { Content, Sider } = Layout;

export const PageDiscord: React.FunctionComponent<IProps> = ({ discord }) => (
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
        Discord
        <Button
          onClick={() => {
            // const url = `https://discordapp.com/api/oauth2/authorize?client_id=${process.env.DISCORD_OAUTH_CLIENT_ID}&redirect_uri=${protocol}://${process.env.DISCORD_OAUTH_CALLBACK}&response_type=token&scope=${process.env.DISCORD_OAUTH_SCOPES}`;
            // const url = `https://discordapp.com/api/oauth2/authorize?client_id=${process.env.DISCORD_OAUTH_CLIENT_ID}&redirect_uri=${protocol}://${process.env.DISCORD_OAUTH_CALLBACK}&response_type=code&scope=${process.env.DISCORD_OAUTH_SCOPES}`;
            const url = `https://discordapp.com/api/oauth2/authorize?response_type=code&client_id=${process.env.DISCORD_OAUTH_CLIENT_ID}&scope=${process.env.DISCORD_OAUTH_SCOPES}&redirect_uri=${process.env.DISCORD_OAUTH_CALLBACK_TEMPORARY}&prompt=none`;
            openExternal(url);
          }}
        >
          Authorize Discord APP
        </Button>
        <pre>{JSON.stringify(discord, null, 2)}</pre>
      </Content>
    </Layout>
  </>
)

const smart = connect(
  ({ discord }: RootState) => ({ discord }),
  (dispatch) => ({}),
);

export default smart(PageDiscord) as ConnectedComponent<any, any>;
