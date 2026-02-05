"use strict";
// import { call, put, takeLatest } from 'redux-saga/effects';
// import { fetchUsersSuccess, fetchUsersFailure } from "./actions";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = userSaga;
// //Api function
// function fetchUsersApi() {
//     return fetch('https://jsonplaceholder.typicode.com/users')
//         .then(res => res.json());
// }
// // Worker Saga
// function* fetchUsersWorker() {
//     try {
//         const users = yield call(fetchUsersApi);
//         yield put(fetchUsersSuccess(users))
//     } catch (error) {
//         yield put(fetchUsersFailure(error.message));
//     }
// }
// // Watcher saga
// export default function* usersSaga() {
//     yield takeLatest('FETCH_USERS_REQUEST', fetchUsersWorker);
// }
// import { put, takeLatest, select } from 'redux-saga/effects';
// import { toggleSuccess } from "./actions";
// const getToggleState = ((state) => state.toggleState.active);
// function* toggleWorker() {
//     const current = yield select(getToggleState)
//     yield put(toggleSuccess(!current))
// }
// export default function* userSagas() {
//     yield takeLatest('TOGGLE_REQUEST', toggleWorker);
// }
const effects_1 = require("redux-saga/effects");
const api_1 = require("./Content/api");
const actions_1 = require("./actions");
//worker saga
function* fetchUsersWorker() {
    try {
        const [users, posts, comments] = yield (0, effects_1.all)([
            (0, effects_1.call)((0, api_1.callAPI)('https://jsonplaceholder.typicode.com/users')),
            (0, effects_1.call)((0, api_1.callAPI)('https://jsonplaceholder.typicode.com/posts')),
            (0, effects_1.call)((0, api_1.callAPI)('https://jsonplaceholder.typicode.com/comments'))
        ]);
        yield (0, effects_1.put)((0, actions_1.fetchUsersSuccess)(users, posts, comments));
    }
    catch (error) {
        yield (0, effects_1.put)((0, actions_1.fetchUsersFailure)(error.message));
    }
}
// watcher saga
function* userSaga() {
    yield (0, effects_1.takeLatest)('FETCH_ALL_REQUEST', fetchUsersWorker);
}
//# sourceMappingURL=userSagas.js.map