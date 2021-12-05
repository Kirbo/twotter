import { Layout } from 'antd';
import React from 'react';
import AppMenu from '../AppMenu';

const { Header } = Layout;

export const AppHeader = () => (
  <Header
    className="header"
    style={{ position: 'fixed', zIndex: 1, width: '100%' }}
  >
    <div className="logo" />
    <AppMenu />
  </Header>
);

export default AppHeader;
