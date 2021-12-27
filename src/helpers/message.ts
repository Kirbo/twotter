import { ISceneSetting } from '../redux/settings'
import { TwitchSetting } from '../redux/twitch'

export const resolveMessage = (
  {
    withCategory,
    withoutCategory,
  }: { withCategory?: string; withoutCategory?: string },
  scene?: ISceneSetting,
  account?: TwitchSetting
) => {
  let message = scene?.category && withCategory ? withCategory : withoutCategory

  message = `${message}`.replace('<br>', '\n')

  if (scene && scene?.category) {
    message = message.replace('<category>', scene?.category)
  }

  if (account && account?.name) {
    message = message.replace(
      '<channel-url>',
      `https://twitch.tv/${account.name}`
    )
    message = message.replace('<channel-name>', account.name)
  }

  return message
}
