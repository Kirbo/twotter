import {
  Breadcrumb,
  Button,
  Icon,
  Input,
  Layout,
  Menu,
  Radio,
  Table,
} from 'antd';
import React, { useState } from 'react';
import { connect, ConnectedComponent } from 'react-redux';
import { ReduxActionUpdate, RootState } from 'twotter';
import {
  addWebhook,
  WebhookParams,
  WebhookSetting,
  WebhookState,
} from '../../../redux/webhook';

interface IProps {
  webhook: WebhookState;
  handleAddWebhook: (webhook: WebhookParams) => ReduxActionUpdate;
}

const { SubMenu } = Menu;
const { Content, Sider } = Layout;

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    render: (text: string) => <a>{text}</a>,
  },
  {
    title: 'URL',
    dataIndex: 'url',
  },
];

export const PageWebhooks: React.FunctionComponent<IProps> = ({
  webhook,
  handleAddWebhook,
}) => {
  const [name, setName] = useState<string>('');
  const [url, setUrl] = useState<string>('');
  const [enabled, setEnabled] = useState<boolean>(true);

  const rowSelection = {
    onChange: (
      selectedRowKeys: React.Key[],
      selectedRows: WebhookSetting[]
    ) => {
      console.log(
        `selectedRowKeys: ${selectedRowKeys}`,
        'selectedRows: ',
        selectedRows
      );
    },
    getCheckboxProps: (record: WebhookSetting) => ({
      disabled: !record.enabled,
      name: record.name,
    }),
  };

  return (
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
          <div>
            <div>
              Add new:
              <Input
                placeholder="Name"
                onChange={(e) => setName(e.currentTarget.value)}
              />
              <Input
                placeholder="URL"
                onChange={(e) => setUrl(e.currentTarget.value)}
              />
              <Radio.Group
                defaultValue={true}
                buttonStyle="solid"
                onChange={(e) => setEnabled(e.target.value)}
              >
                <Radio.Button value={true}>Enabled</Radio.Button>
                <Radio.Button value={false}>Disabled</Radio.Button>
              </Radio.Group>
              <Button
                onClick={() => {
                  setName('');
                  setUrl('');

                  handleAddWebhook({
                    name,
                    url,
                    enabled,
                  });
                }}
              >
                Add
              </Button>
            </div>
            <Table
              rowSelection={rowSelection}
              columns={columns}
              rowKey="id"
              dataSource={webhook.webhooks}
            />
          </div>
        </Content>
      </Layout>
    </>
  );
};

const smart = connect(
  ({ webhook }: RootState) => ({ webhook }),
  (dispatch) => ({
    handleAddWebhook: (webhook: WebhookParams) => dispatch(addWebhook(webhook)),
  })
);

export default smart(PageWebhooks) as ConnectedComponent<any, any>;
