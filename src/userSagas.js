// import { call, put, takeLatest } from 'redux-saga/effects';
// import { fetchUsersSuccess, fetchUsersFailure } from "./actions";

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




import { call, put, takeLatest, all, takeEvery } from 'redux-saga/effects';
import { callAPI } from "./Content/api";
import { fetchUsersSuccess, fetchUsersFailure } from './actions';
//worker saga

function* fetchUsersWorker() {
    try {
        const [users, posts] = yield all([
            call(callAPI('https://jsonplaceholder.typicode.com/users')),
            call(callAPI('https://jsonplaceholder.typicode.com/posts')),
        ]);

        yield put(fetchUsersSuccess(users, posts));
    } catch (error) {
        yield put(fetchUsersFailure(error.message))
    }
}
// watcher saga
export default function* userSaga() {
    yield takeLatest('FETCH_ALL_REQUEST', fetchUsersWorker)
}
