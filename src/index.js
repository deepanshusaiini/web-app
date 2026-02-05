import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import store from './store';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import UserList from './UserList';
import rootReducer from './Content/rootReducer';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  // <React.StrictMode>
  // <App />
  // </React.StrictMode>

  <Provider store={store}>
    <App />
  </Provider>

);
reportWebVitals();


