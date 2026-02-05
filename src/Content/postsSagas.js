import { call, put, takeLatest } from 'redux-saga/effects';
// import { FETCH_USERS_SUCCESS, FETCH_USERS_FAILURE, FETCH_USERS_REQUEST } from "./actions";
import { fetchPostsFailure, fetchPostsSuccess } from '../actions';

function fetchPostsApi() {
  return fetch('https://jsonplaceholder.typicode.com/posts')
    .then(res => res.json());
}

function* fetchPostsWorker() {
  try {
    const posts = yield call(fetchPostsApi);
    yield put(fetchPostsSuccess(posts))
  } catch (error) {
    yield put(fetchPostsFailure (error.message ));
  }
}

export default function* postsSaga() {
  yield takeLatest('FETCH_USERS_REQUEST', fetchPostsWorker);
}