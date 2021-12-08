import React from 'react';
import { Route, Switch } from 'react-router';

import rootMenu from '../../rootMenu';

const hashKey = window.location.hash.replace('#/', '');
const initial = (hashKey && rootMenu.find((m: any) => m.key === hashKey)) ||
  rootMenu.find((m: any) => m.initial) || { component: '' };

export const AppRouter = () => (
  <>
    <Switch>
      {rootMenu.map((section: any) => (
        <Route
          key={`route-${section.key}`}
          path={`/${section.key}`}
          exact={section.exact}
          component={section.component}
        />
      ))}
      <Route render={() => <initial.component />} />
    </Switch>
  </>
);

export default AppRouter;
