import React from 'react';
import { Progress } from 'antd';

import '../../antd.less';

const Overlay: React.FunctionComponent = (): JSX.Element => (
  <div>
    moi
    <Progress
      percent={55}
      status='active'
      showInfo={false}
    />
  </div>
);

export default Overlay;
