import { ServerState, SettingsState } from '.'

const initial = {
  server: {
    host: 'localhost',
    // host: '192.168.8.117',
    port: 4444,
    password: undefined,
  } as ServerState,
  scenes: [] as any,
  afk: {
    time: 2 * 60,
    toggleGroup: true,
  },
}

export default initial as SettingsState
