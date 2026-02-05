"use strict";
// import { FETCH_USERS_REQUEST, FETCH_USERS_SUCCESS, FETCH_USERS_FAILURE } from "./actions";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = userReducer;
const actions_1 = require("./actions");
// const initialState = {
//     users: [],
//     error: null,
// };
// export default function userReducer(state = initialState, action) {
//     // console.log('initial state is', state)
//     // console.log("Action is",action)
//     switch (action.type) {
//         case 'FETCH_USERS_REQUEST':
//             return { state };
//         case 'FETCH_USERS_SUCCESS':
//             return { state, users: action.payload }
//         case 'FETCH_USERS_FAILURE':
//             return { state, error: action.payload };
//         default:
//             return state;
//     }
// }
const initialState = {
    users: [],
    posts: [],
    comments: [],
    loading: false,
    error: null,
};
function userReducer(state = initialState, action) {
    console.log(action);
    switch (action.type) {
        case 'FETCH_ALL_REQUEST':
            return { ...state, loading: true };
        case 'FETCH_ALL_SUCCESS':
            return { ...state, loading: false, users: action.payload.users, posts: action.payload.posts, comments: action.payload.comments };
        case 'FETCH_ALL_FAILURE':
            return { ...state, loading: false, error: action.error };
        default:
            return state;
    }
}
// const initialState ={
//     active: false,
//     value:''
// }
// export default function toggleReducer(state = initialState, action) {
//     switch (action.type) {
//         case TOGGLE_UPDATE:
//             return { ...state, active: !state.active }
//         default:
//             return state;
//     }
// }
//# sourceMappingURL=toggleReducer.js.map