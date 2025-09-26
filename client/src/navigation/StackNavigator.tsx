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
import { FAQ } from '../screens/FAQ';
import { MyRating } from '../screens/MyRating';
import { components } from '../components';
import { TermsAndConditions } from '../components/TermsAndConditions';

const stack = createBrowserRouter([
  { 
    path: '/', 
    element: (
      <components.SessionManager>
        <screens.StudentRegister />
      </components.SessionManager>
    )
  },
  { 
    path: '/tab-navigator', 
    element: (
      <components.SessionManager>
        <TabNavigator />
      </components.SessionManager>
    )
  },
  { 
    path: '/student-register', 
    element: (
      <components.SessionManager>
        <StudentRegister />
      </components.SessionManager>
    )
  },
  { 
    path: '/student-home', 
    element: (
      <components.SessionManager>
        <StudentHome />
      </components.SessionManager>
    )
  },
  { 
    path: '/rank-now', 
    element: (
      <components.SessionManager>
        <RankNow />
      </components.SessionManager>
    )
  },
  { 
    path: '/ranknow-two', 
    element: (
      <components.SessionManager>
        <RankNowTwo />
      </components.SessionManager>
    )
  },
  { 
    path: '/ranked-people', 
    element: (
      <components.SessionManager>
        <RankedPeople />
      </components.SessionManager>
    )
  },
  { 
    path: "/privacy", 
    element: (
      <components.SessionManager>
        <Privacy />
      </components.SessionManager>
    )
  },
  { 
    path: "/faq", 
    element: (
      <components.SessionManager>
        <FAQ />
      </components.SessionManager>
    )
  },
  { 
    path: "/my-rating", 
    element: (
      <components.SessionManager>
        <MyRating />
      </components.SessionManager>
    )
  },
  { 
    path: "/terms", 
    element: (
      <components.SessionManager>
        <TermsAndConditions onAgree={() => window.history.back()} />
      </components.SessionManager>
    )
  },
  { 
    path: "/rankupdateOne/:ranking_user_id", 
    element: (
      <components.SessionManager>
        <RankUpdateOne />
      </components.SessionManager>
    )
  },
  { 
    path: "/rankupdatefinal/:ranking_user_id", 
    element: (
      <components.SessionManager>
        <RankupdateFinal />
      </components.SessionManager>
    )
  }
]);

export const StackNavigator: React.FC = () => {
  return <RouterProvider router={stack} />;
};
