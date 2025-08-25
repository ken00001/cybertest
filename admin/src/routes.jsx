import React, { Suspense, Fragment, lazy } from 'react';
import { Routes, Navigate, Route } from 'react-router-dom';

// project import
import Loader from './components/Loader/Loader';
import AdminLayout from './layouts/AdminLayout';
// import CustomerList from 'views/Pages/CustomerList';

import { APP_PREFIX_PATH, BASE_URL } from './config/constant';

// ==============================|| ROUTES ||============================== //

const renderRoutes = (routes = []) => (
  <Suspense fallback={<Loader />}>
    <Routes>
      {routes.map((route, i) => {
        const Guard = route.guard || Fragment;
        const Layout = route.layout || Fragment;
        const Element = route.element;

        return (
          <Route
            key={i}
            path={route.path}
            exact={route.exact}
            element={
              <Guard>
                <Layout>{route.routes ? renderRoutes(route.routes) : <Element props={true} />}</Layout>
              </Guard>
            }
          />
        );

      })}
    </Routes>
  </Suspense>
);

export const routes = [
  {
    exact: 'true',
    path: "/",
    element: lazy(() => import('./views/auth/signin/SignIn1'))
  },
  {
    exact: 'true',
    path:  '/signin',
    element: lazy(() => import('./views/auth/signin/SignIn1'))
  },
  {
    exact: 'true',
    path: '/forgot-password-1',
    element: lazy(() => import('./views/auth/forgot-password/ForgotPassword1'))
  },
  {
    exact: 'true',
    path:  '/reset-password',
    element: lazy(() => import('./views/auth/reset-password/ResetPassword1'))
  },

  {
    path: '*',
    layout: AdminLayout,
    routes: [
      {
        exact: 'true',
        path: '/',
        element: lazy(() => import('./views/auth/signin/SignIn1'))
      },
      {
        exact: 'true',
        path: '/dashboard',
        element: lazy(() => import('./views/dashboard'))
      },
      {
        exact: 'true',
        path: '/user_list',
        element: lazy(() => import('./views/Pages/UserList'))
      },

      {
        exact: 'true',
        path: '/deleted_list',
        element: lazy(() => import('./views/Pages/DeletedCustomer'))
      },
      {
        exact: 'true',
        path: '/viewcustomer/:user_id',
        element: lazy(() => import('./views/Pages/ViewCustomer'))
      },
      {
        exact: 'true',
        path: '/manage-broadcast',
        element: lazy(() => import('./views/Pages/ManageBroadcast'))
      },
      {
        exact: 'true',
        path: '/manage-content',
        element: lazy(() => import('./views/Pages/ManageContent'))
      },
      {
        exact: 'true',
        path: '/profile',
        element: lazy(() => import('./views/Pages/Profile'))
      },
      {
        exact: 'true',
        path: '/sample-page',
        element: lazy(() => import('./views/extra/SamplePage'))
      },
      {
        exact: 'true',
        path: '/manageschool',
        element: lazy(() => import('./views/Pages/ManageSchool'))
      },
      {
        exact: 'true',
        path: '/managedegree',
        element: lazy(() => import('./views/Pages/ManageDegree'))
      },
      {
        exact: 'true',
        path: '/manageranking',
        element: lazy(() => import('./views/Pages/ManageRanking'))
      },
      {
        exact: 'true',
        path: '/viewuser',
        element: lazy(() => import('./views/Pages/ViewUser'))
      },
      {
        exact: 'true',
        path: '/addschool',
        element: lazy(() => import('./views/Pages/AddSchool'))
      },
      {
        exact: 'true',
        path: '/adddegree',
        element: lazy(() => import('./views/Pages/AddDegree'))
      },
      {
        exact: 'true',
        path: `/viewrankedpeople/:user_id`,
        element: lazy(() => import('./views/Pages/ViewRankedPeople'))
      },
      {
        exact: 'true',
        path: '/view-deleted-customer/:user_id',
        element: lazy(() => import('./views/Pages/ViewDeletedCustomer'))
      },

      {
        path: '*',
        exact: 'true',
        element: () => <Navigate to={BASE_URL} />
      }
    ]
  }
];

export default renderRoutes;
