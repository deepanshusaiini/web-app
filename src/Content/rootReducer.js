// import {combineReducers} from'redux';
// import usersReducer from '../userReducer';
// import postsReducer from './postsReducer';

// const rootReducers=combineReducers({
//     usersState:usersReducer,
//     postsState:postsReducer,
// })

// export default rootReducers;


import { combineReducers } from 'redux';
import toggleReducer from '../toggleReducer';
import inputReducer from './inputReducer';

const rootReducer = combineReducers({
    toggleState: toggleReducer,
    inputState: inputReducer,
});
export default rootReducer;