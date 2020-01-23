import { RootState } from 'twitcher';

import * as React from 'react';
import { Button } from 'antd';
import { ConnectedComponentClass, connect } from 'react-redux';

import { requestConnect, requestDisconnect, ConnectionState, status } from '../../../redux/connection';

interface IProps {
  connection: ConnectionState;
  callConnect: any;
  callDisconnect: any;
}

const App: React.FunctionComponent<IProps> = ({ connection, callConnect, callDisconnect }): JSX.Element => (
  <React.Fragment>
    <div>
      connection: {connection}
    </div>
    <Button
      onClick={() => {
        [status.INITIAL, status.DISCONNECTED, status.DISCONNECTING].includes(connection) ? callConnect() : callDisconnect();
      }}
      // disabled={[status.CONNECTING, status.DISCONNECTING].includes(connection)}
    >
      {[status.INITIAL, status.DISCONNECTED, status.DISCONNECTING].includes(connection) ? 'Connect' : 'Disconnect'}
    </Button>
  </React.Fragment>
);

const smart = connect(
  ({ connection }: RootState) => ({
    connection,
  }),
  (dispatch) => ({
    callConnect: () => dispatch(requestConnect()),
    callDisconnect: () => dispatch(requestDisconnect()),
  }),
);

export default smart(App) as ConnectedComponentClass<any, any>;
