import 'reset-css';
import 'swiper/css';
import './scss/index.scss';
import { store } from './store/store';
import { Provider } from 'react-redux';

import { StackNavigator } from './navigation/StackNavigator';

function App() {
  return (
    <div className='font-rubik min-h-screen bg-light'>
      <Provider store={store}>
        <StackNavigator />
      </Provider>
    </div>
  );
}

export default App;
