import { all } from "redux-saga/effects";
import postsSaga from "./postsSagas";
import usersSaga from "../userSagas";

export default function* rootSaga() {
    yield all([
        usersSaga(),
        postsSaga(),
    ])
}

