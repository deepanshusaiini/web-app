import { createStore, applyMiddleware } from 'redux';
import createSagaMiddleware from 'redux-saga';
import { composeWithDevTools } from '@redux-devtools/extension';
import rootReducer from './Content/rootReducer';
// import reducer from './userReducer';
// import userSaga from './userSagas';
// import postSaga from './Content/postsSagas';
import rootSaga from './Content/rootSaga';


const sagaMiddleware = createSagaMiddleware();

const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(sagaMiddleware))
)

sagaMiddleware.run(rootSaga);

export default store;





