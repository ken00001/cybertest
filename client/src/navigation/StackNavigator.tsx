import React from 'react';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { screens } from '../screens';
import { TabNavigator } from './TabNavigator';
import { StudentRegister } from '../screens/StudentRegister';
import { StudentHome } from '../screens/tabs/StudentHome';
import { RankNow } from '../screens/RankNow';
import { RankNowTwo } from '../screens/RankNowTwo';
import { RankedPeople } from '../screens/tabs/RankedPeople';
import { Privacy } from '../screens/Privacy';
import { RankUpdateOne } from '../screens/RankUpdateOne';
import { RankupdateFinal } from '../screens/RankupdateFinal';

const stack = createBrowserRouter([
  { path: '/', element: <screens.StudentRegister /> },
  { path: '/tab-navigator', element: <TabNavigator /> },
  { path: '/student-register', element: <StudentRegister /> },
  { path: '/student-home', element: <StudentHome /> },
  { path: '/rank-now', element: <RankNow /> },
  { path: '/ranknow-two', element: <RankNowTwo /> },
  { path: '/ranked-people', element: <RankedPeople /> },
  { path: "/privacy", element: <Privacy /> },
  { path: "/rankupdateOne/:ranking_user_id", element: <RankUpdateOne /> },
  { path: "/rankupdatefinal/:ranking_user_id", element: <RankupdateFinal /> }
]);


export const StackNavigator: React.FC = () => {
  return <RouterProvider router={stack} />;
};
