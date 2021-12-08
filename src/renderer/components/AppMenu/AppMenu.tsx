import React from 'react';
import { Menu } from 'antd';
import { push } from 'connected-react-router';

import store from '../../../redux/storeRenderer';

import rootMenu from '../../rootMenu';

const handleClick = (event: any) => {
  const { key } = rootMenu.find((s: any) => s.key === event.key) || { key: '' };
  store.dispatch(push(`/${key}`));
};

const hashKey = window.location.hash.replace('#/', '');
const initial = (hashKey && rootMenu.find((m: any) => m.key === hashKey)) ||
  rootMenu.find((m: any) => m.initial) || { key: '' };

export const AppMenu = () => (
  <Menu
    theme="dark"
    mode="horizontal"
    defaultSelectedKeys={[initial.key]}
    onClick={handleClick}
    style={{ lineHeight: '64px' }}
  >
    {rootMenu.map((section) => (
      <Menu.Item key={section.key}>{section.name}</Menu.Item>
    ))}
  </Menu>
);

export default AppMenu;
