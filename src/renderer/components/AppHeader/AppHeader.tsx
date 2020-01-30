import React from 'react';
import { Layout } from 'antd';

const { Header } = Layout;

import AppMenu from '../AppMenu';

export const AppHeader = () => (
  <Header className='header'>
    <div className='logo' />
    <AppMenu />
  </Header>
)

export default AppHeader;
