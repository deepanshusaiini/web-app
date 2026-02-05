"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = postsSaga;
const effects_1 = require("redux-saga/effects");
// import { FETCH_USERS_SUCCESS, FETCH_USERS_FAILURE, FETCH_USERS_REQUEST } from "./actions";
const actions_1 = require("../actions");
function fetchPostsApi() {
    return fetch('https://jsonplaceholder.typicode.com/posts')
        .then(res => res.json());
}
function* fetchPostsWorker() {
    try {
        const posts = yield (0, effects_1.call)(fetchPostsApi);
        yield (0, effects_1.put)((0, actions_1.fetchPostsSuccess)(posts));
    }
    catch (error) {
        yield (0, effects_1.put)((0, actions_1.fetchPostsFailure)(error.message));
    }
}
function* postsSaga() {
    yield (0, effects_1.takeLatest)('FETCH_USERS_REQUEST', fetchPostsWorker);
}
//# sourceMappingURL=postsSagas.js.map