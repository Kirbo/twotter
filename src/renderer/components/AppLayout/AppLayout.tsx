import React from 'react';
import { Layout } from 'antd';

import AppHeader from '../AppHeader';
import AppRouter from '../AppRouter';

export const AppLayout = () => (
  <Layout>
    <AppHeader />
    <Layout>
      <AppRouter />
    </Layout>
  </Layout>
)

export default AppLayout;
