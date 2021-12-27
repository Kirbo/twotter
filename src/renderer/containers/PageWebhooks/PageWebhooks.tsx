import {
  Breadcrumb,
  Button,
  Icon,
  Input,
  Layout,
  Radio,
  Select,
  Table,
  Tooltip,
} from 'antd'
import React, { useState } from 'react'
import { connect, ConnectedComponent } from 'react-redux'
import { ReduxActionUpdate, RootState } from 'twotter'
import { resolveMessage } from '../../../helpers/message'
import { OBSState } from '../../../redux/obs'
import { ISceneSetting, SettingsState } from '../../../redux/settings'
import { TwitchSetting, TwitchState } from '../../../redux/twitch'
import {
  addMessage,
  addWebhook,
  removeMessage,
  removeWebhook,
  updateMessage,
  updateWebhook,
  WebhookHooks,
  WebhookMessage,
  WebhookMessageParams,
  WebhookParams,
  WebhookSetting,
  WebhookState,
} from '../../../redux/webhook'

interface IProps {
  obs: OBSState
  twitch: TwitchState
  webhook: WebhookState
  settings: SettingsState
  handleAddWebhook: (webhook: WebhookParams) => ReduxActionUpdate
  handleUpdateWebhook: (webhook: WebhookSetting) => ReduxActionUpdate
  handleRemoveWebhook: (webhook: WebhookSetting) => ReduxActionUpdate
  handleAddMessage: (message: WebhookMessageParams) => ReduxActionUpdate
  handleUpdateMessage: (message: WebhookMessage) => ReduxActionUpdate
  handleRemoveMessage: (message: WebhookMessage) => ReduxActionUpdate
}

// const { SubMenu } = Menu
const {
  Content,
  // Sider
} = Layout
const { Option } = Select

const columns = (
  messages: WebhookMessage[],
  twitchTokens: TwitchSetting[],
  handleUpdateWebhook: (value: WebhookSetting) => ReduxActionUpdate,
  handleRemoveWebhook: (value: WebhookSetting) => ReduxActionUpdate
) => [
  {
    title: 'Name',
    dataIndex: 'name',
  },
  {
    title: 'Hooks',
    dataIndex: 'hooks',
    render: (text: string[], record: WebhookSetting) => (
      <Select
        style={{ width: 200 }}
        defaultValue={text}
        mode='multiple'
        allowClear
        onChange={(value: string[]) => {
          handleUpdateWebhook({
            ...record,
            hooks: value,
          })
        }}
      >
        {Object.entries(WebhookHooks).map(([key, hook]) => (
          <Option value={hook} key={`${record.id}-${key}`}>
            {hook}
          </Option>
        ))}
      </Select>
    ),
  },
  {
    title: 'Twitch Accounts',
    dataIndex: 'twitchIds',
    render: (text: string[], record: WebhookSetting) => (
      <Select
        style={{ width: 200 }}
        defaultValue={text}
        mode='multiple'
        allowClear
        onChange={(value: string[]) => {
          handleUpdateWebhook({
            ...record,
            twitchIds: value,
          })
        }}
      >
        {twitchTokens.map(({ id, name }) => (
          <Option value={id} key={`${record.id}-${name}`}>
            {name}
          </Option>
        ))}
      </Select>
    ),
  },
  {
    title: 'Messages',
    dataIndex: 'messageIds',
    render: (text: string[], record: WebhookSetting) => (
      <Select
        style={{ width: 200 }}
        defaultValue={text}
        mode='multiple'
        allowClear
        onChange={(value: string[]) => {
          handleUpdateWebhook({
            ...record,
            messageIds: value,
          })
        }}
      >
        {messages.map(({ id, name }) => (
          <Option value={id} key={`${record.id}-${name}`}>
            {name}
          </Option>
        ))}
      </Select>
    ),
  },
  {
    title: 'URL',
    dataIndex: 'url',
    render: (text: string) => <a>{text}</a>,
  },
  {
    title: 'Actions',
    dataIndex: 'id',
    render: (text: string, record: WebhookSetting) => (
      <Button onClick={() => handleRemoveWebhook(record)}>
        <Icon type='delete' />
      </Button>
    ),
  },
]

const messageColumns = (
  account: TwitchSetting,
  scene: ISceneSetting,
  handleUpdateMessage: (value: WebhookMessage) => ReduxActionUpdate,
  handleRemoveMessage: (value: WebhookMessage) => ReduxActionUpdate
) => [
  {
    title: 'Name',
    dataIndex: 'name',
  },
  {
    title: 'Hook',
    dataIndex: 'hook',
    render: (text: string, record: WebhookMessage) => (
      <Select
        style={{ width: 200 }}
        defaultValue={text}
        allowClear
        onChange={(value: string) => {
          handleUpdateMessage({
            ...record,
            hook: value,
          })
        }}
      >
        {Object.entries(WebhookHooks).map(([key, hook]) => (
          <Option value={hook} key={`${record.id}-${key}`}>
            {hook}
          </Option>
        ))}
      </Select>
    ),
  },
  {
    title: 'Message With Category',
    dataIndex: 'withCategory',
    render: (withCategory: string) => (
      <Tooltip title={resolveMessage({ withCategory }, scene, account)}>
        {withCategory}
      </Tooltip>
    ),
  },
  {
    title: 'Message Without Category',
    dataIndex: 'withoutCategory',
    render: (withoutCategory: string) => (
      <Tooltip title={resolveMessage({ withoutCategory }, scene, account)}>
        {withoutCategory}
      </Tooltip>
    ),
  },
  {
    title: 'Actions',
    dataIndex: 'id',
    render: (text: string, record: WebhookMessage) => (
      <Button onClick={() => handleRemoveMessage(record)}>
        <Icon type='delete' />
      </Button>
    ),
  },
]

export const PageWebhooks: React.FunctionComponent<IProps> = ({
  obs,
  settings,
  twitch,
  webhook,
  handleAddWebhook,
  handleUpdateWebhook,
  handleRemoveWebhook,
  handleAddMessage,
  handleUpdateMessage,
  handleRemoveMessage,
}) => {
  const [name, setName] = useState<string>('')
  const [messageName, setMessageName] = useState<string>('')
  const [messageHook, setMessageHook] = useState<string>('')
  const [messageWithCategory, setMessageWithCategory] = useState<string>('')
  const [messageWithoutCategory, setMessageWithoutCategory] =
    useState<string>('')
  const [url, setUrl] = useState<string>('')
  const [enabled, setEnabled] = useState<boolean>(true)

  const account = twitch.tokens[0]
  const scene =
    settings?.scenes.find(({ sceneName }) => sceneName === obs.currentScene) ||
    settings?.scenes[0]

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
            <div>
              Add new Webhook:
              <Input
                placeholder='Name'
                onChange={e => setName(e.currentTarget.value)}
              />
              <Input
                placeholder='URL'
                onChange={e => setUrl(e.currentTarget.value)}
              />
              <Radio.Group
                defaultValue={true}
                buttonStyle='solid'
                onChange={e => setEnabled(e.target.value)}
              >
                <Radio.Button value={true}>Enabled</Radio.Button>
                <Radio.Button value={false}>Disabled</Radio.Button>
              </Radio.Group>
              <Button
                onClick={() => {
                  handleAddWebhook({
                    name,
                    url,
                    enabled,
                  })
                }}
              >
                Add
              </Button>
            </div>
            <Table
              columns={columns(
                webhook.messages,
                twitch.tokens,
                handleUpdateWebhook,
                handleRemoveWebhook
              )}
              rowKey='id'
              dataSource={webhook.webhooks}
            />
          </div>

          <div>
            Replacing placeholders, examples:
            <pre>{`
<br> = Line Break
<category> = ${scene?.category}
<channel-name> = ${account?.name}
<channel-url> = https://twitch.tv/${account?.name}
              `}</pre>
          </div>

          <div>
            <div>
              Add new message:
              <Input
                placeholder='Name'
                onChange={e => setMessageName(e.currentTarget.value)}
              />
              <Select
                style={{ width: 200 }}
                onChange={(value: string) => {
                  setMessageHook(value)
                }}
              >
                {Object.entries(WebhookHooks).map(([key, hook]) => (
                  <Option value={hook} key={`${hook}-${key}`}>
                    {hook}
                  </Option>
                ))}
              </Select>
              <Input
                placeholder='Message with <category>'
                onChange={e => setMessageWithCategory(e.currentTarget.value)}
              />
              <Input
                placeholder='Message without category'
                onChange={e => setMessageWithoutCategory(e.currentTarget.value)}
              />
              <Button
                onClick={() => {
                  handleAddMessage({
                    name: messageName,
                    hook: messageHook,
                    withCategory: messageWithCategory,
                    withoutCategory: messageWithoutCategory,
                  })
                }}
              >
                Add
              </Button>
            </div>
            <Table
              columns={messageColumns(
                account,
                scene,
                handleUpdateMessage,
                handleRemoveMessage
              )}
              rowKey='id'
              dataSource={webhook.messages}
            />
          </div>
        </Content>
      </Layout>
    </>
  )
}

const smart = connect(
  ({ obs, settings, twitch, webhook }: RootState) => ({
    obs,
    settings,
    twitch,
    webhook,
  }),
  dispatch => ({
    handleAddWebhook: (webhook: WebhookParams) => dispatch(addWebhook(webhook)),
    handleUpdateWebhook: (webhook: WebhookSetting) =>
      dispatch(updateWebhook(webhook)),
    handleRemoveWebhook: (webhook: WebhookSetting) =>
      dispatch(removeWebhook(webhook)),

    handleAddMessage: (message: WebhookMessageParams) =>
      dispatch(addMessage(message)),
    handleUpdateMessage: (message: WebhookMessage) =>
      dispatch(updateMessage(message)),
    handleRemoveMessage: (message: WebhookMessage) =>
      dispatch(removeMessage(message)),
  })
)

export default smart(PageWebhooks) as ConnectedComponent<any, any>
