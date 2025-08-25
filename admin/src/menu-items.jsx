import { APP_PREFIX_PATH } from "config/constant";

const menuItems = {
  items: [
    {
      id: 'navigation',
      type: 'group',
      icon: 'icon-navigation',
      children: [
        {
          id: 'dashboard',
          title: 'Dashboard',
          type: 'item',
          icon: 'feather icon-home',
          url: '/dashboard'
        },

        {
          id: 'user-list',
          title: 'Manage User',
          type: 'item',
          icon: 'feather icon-user',
          url: '/user_list'

        },


        {
          id: 'manage-school',
          title: 'Manage School',
          type: 'item',
          icon: 'feather icon-book',

          url: '/manageschool'
        },
        {
          id: 'manage-degree',
          title: 'Manage Degree',
          type: 'item',
          icon: 'feather icon-award',
          url: '/managedegree'
        },
        {
          id: 'manage-ranking',
          title: 'Manage Ranking',
          type: 'item',
          icon: 'feather icon-star',
          url: '/manageranking',

          

        },

        {
          id: 'manage-content',
          title: 'Manage Content',
          type: 'item',
          icon: 'feather icon-tablet',
          url: '/manage-content'
        },
       
      ]
    }
  ]
};

export default menuItems;
