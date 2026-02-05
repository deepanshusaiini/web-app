"use strict";
// export const FETCH_USERS_REQUEST = 'FETCH_USERS_REQUEST';
// export const FETCH_USERS_SUCCESS = 'FETCH_USERS_SUCCESS';
// export const FETCH_USERS_FAILURE = 'FETCH_USERS_FAILURE;';
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateInput = exports.UPDATE_INPUT = exports.fetchPostsFailure = exports.fetchPostsSuccess = exports.fetchPostsRequest = exports.fetchUsersFailure = exports.fetchUsersSuccess = exports.fetchUsersRequest = void 0;
// export const fetchUSers = () => ({ type: FETCH_USERS_REQUEST })
const fetchUsersRequest = () => ({ type: 'FETCH_USERS_REQUEST' });
exports.fetchUsersRequest = fetchUsersRequest;
const fetchUsersSuccess = (users) => ({ type: 'FETCH_USERS_SUCCESS', payload: users });
exports.fetchUsersSuccess = fetchUsersSuccess;
const fetchUsersFailure = (error) => ({ type: 'FETCH_USERS_FAILURE', payload: error });
exports.fetchUsersFailure = fetchUsersFailure;
//posts saga
const fetchPostsRequest = () => ({ type: 'FETCH_POSTS_REQUEST' });
exports.fetchPostsRequest = fetchPostsRequest;
const fetchPostsSuccess = (posts) => ({ type: 'FETCH_POSTS_SUCCESS', payload: posts });
exports.fetchPostsSuccess = fetchPostsSuccess;
const fetchPostsFailure = (error) => ({ type: 'FETCH_POSTS_FAILURE', payload: error });
exports.fetchPostsFailure = fetchPostsFailure;
// export const TOGGLE_UPDATE = 'TOGGLE_UPDATE'
// export const toggleUpdate = () => ({
//     type: TOGGLE_UPDATE,
// })
// export const toggleSuccess=(value)=>({
//     type:'TOGGLE_SUCCESS',
//     payload:value
// })
exports.UPDATE_INPUT = 'UPDATE_INPUT';
const updateInput = (isChecked) => {
    return {
        type: exports.UPDATE_INPUT,
        payload: isChecked
    };
};
exports.updateInput = updateInput;
// export const fetchAllRequest = () => ({
//     type: 'FETCH_ALL_REQUEST'
// })
// export const fetchAllSuccess = (users, posts, comments) => ({
//     type: 'FETCH_ALL_SUCCESS',
//     payload: { users, posts, comments }
// })
// export const fetchAllFailure = (error) => ({
//     type: 'FETCH__ALL_FAILURE',
//     payload: error
// })
//# sourceMappingURL=actions.js.map