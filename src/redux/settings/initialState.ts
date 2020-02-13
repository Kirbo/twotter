import { SettingsState, ServerState } from '.';

// import storage from '../../main/src/Storage';

const initial = {
  server: {
    host: 'localhost',
    // host: '192.168.8.117',
    port: 4444,
    password: undefined,
  } as ServerState,
  scenes: [] as any,
};
// const initialState = {
//   ...initial,
//   ...storage.get('settings', initial),
// };

export default initial as SettingsState;
