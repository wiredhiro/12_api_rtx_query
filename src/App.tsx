// App.tsx
import React from 'react';
import { Provider } from 'react-redux';
import store from './store';
import UserList from './UserList';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>RTK Query API Fetch Example</h1>
        <UserList />
      </div>
    </Provider>
  );
};

export default App;
