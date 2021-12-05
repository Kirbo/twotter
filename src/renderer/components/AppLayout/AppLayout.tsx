import { Layout } from 'antd';
import React from 'react';
import AppHeader from '../AppHeader';
import AppRouter from '../AppRouter';

export const AppLayout = () => (
  <Layout>
    <AppHeader />
    <Layout style={{ marginTop: 64 }}>
      <AppRouter />
    </Layout>
  </Layout>
);

export default AppLayout;
