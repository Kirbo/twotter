import { WebhookState } from '.'

const initial = {
  webhooks: [],
  messages: [
    {
      hook: 'SCENE-CHANGE',
      id: 'b3813dcf-7e43-44ad-86c3-78e2665916b5',
      name: 'Scene switch - ENG',
      withCategory: '<channel-name> switching to <category>',
      withoutCategory: '',
    },
    {
      hook: 'STREAM-STARTING',
      id: 'e70c47fb-e4ac-4db8-9c2f-f01e93793d3c',
      name: 'Start stream - ENG',
      withCategory:
        '<channel-name> is starting to steam <category><br><channel-url>',
      withoutCategory: '<channel-name> is starting to stream<br><channel-url>',
    },
  ],
}

export default initial as WebhookState
