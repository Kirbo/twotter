import React from 'react';
import { Route } from 'react-router';

import rootMenu from '../../rootMenu';

export const AppRouter = () => (
  <>
    {rootMenu.map((section: any) => <Route key={`route-${section.key}`} path={section.path} exact={section.exact} component={section.component} />)}
  </>
)

export default AppRouter;
