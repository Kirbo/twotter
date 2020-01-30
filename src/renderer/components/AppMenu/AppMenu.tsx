import React from 'react';
import { Menu } from 'antd';
import { push } from 'connected-react-router';

import store from '../../../redux/storeRenderer';

import rootMenu from '../../rootMenu';

const handleClick = (event: any) => {
  const { path } = rootMenu.find((s: any) => s.key === event.key) || { path: '/' };
  store.dispatch(push(path))
}

export const AppMenu = () => (
  <Menu
    theme='dark'
    mode='horizontal'
    defaultSelectedKeys={[rootMenu[0].key]}
    onClick={handleClick}
    style={{ lineHeight: '64px' }}
  >
    {rootMenu.map(section => <Menu.Item key={section.key}>{section.name}</Menu.Item>)}
  </Menu>
)

export default AppMenu;
