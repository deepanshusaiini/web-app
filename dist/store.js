"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const redux_1 = require("redux");
const redux_saga_1 = __importDefault(require("redux-saga"));
const extension_1 = require("@redux-devtools/extension");
const rootReducer_1 = __importDefault(require("./Content/rootReducer"));
// import reducer from './userReducer';
// import userSaga from './userSagas';
// import postSaga from './Content/postsSagas';
const rootSaga_1 = __importDefault(require("./Content/rootSaga"));
const sagaMiddleware = (0, redux_saga_1.default)();
const store = (0, redux_1.createStore)(rootReducer_1.default, (0, extension_1.composeWithDevTools)((0, redux_1.applyMiddleware)(sagaMiddleware)));
sagaMiddleware.run(rootSaga_1.default);
exports.default = store;
//# sourceMappingURL=store.js.map