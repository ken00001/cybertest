import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { screens } from '../screens';
import { components } from '../components';
import { TabNavigator } from './TabNavigator';
import { StudentRegister } from '../screens/StudentRegister';
import { StudentHome } from '../screens/tabs/StudentHome';
import { RankNow } from '../screens/RankNow';
import { RankNowTwo } from '../screens/RankNowTwo';
import { APP_PREFIX_PATH } from '../config';
import { RankedPeople } from '../screens/tabs/RankedPeople';
import { Privacy } from '../screens/Privacy';
import { RankUpdateOne } from '../screens/RankUpdateOne';
import { RankupdateFinal } from '../screens/RankupdateFinal';

const stack = createBrowserRouter([
  {
    path: APP_PREFIX_PATH + '/',
    element: <screens.StudentRegister />,
  },
  {
    path: APP_PREFIX_PATH + '/tab-navigator',
    element: <TabNavigator />,
  },
  {
    path: APP_PREFIX_PATH + '/student-register',
    element: <StudentRegister />,
  },
  {
    path: APP_PREFIX_PATH + '/student-home',
    element: <StudentHome />,
  },
  {
    path: APP_PREFIX_PATH + '/rank-now',
    element: <RankNow />,
  },
  {
    path: APP_PREFIX_PATH + '/ranknow-two',
    element: <RankNowTwo />,
  },
  { 
    path: APP_PREFIX_PATH + '/ranked-people',
    element: <RankedPeople/>,
  },
  {
    path: APP_PREFIX_PATH + "/privacy-P" ,
    element:<Privacy/>,
  },
  {
    path: APP_PREFIX_PATH + "/rankupdateOne/:ranking_user_id",
    element:<RankUpdateOne/>
  },
  {
    path: APP_PREFIX_PATH + "/rankupdatefinal/:ranking_user_id",
    element: <RankupdateFinal/>
  }
]);


export const StackNavigator: React.FC = () => {

  return <RouterProvider router={stack} />;
};
