"use strict";
// import {combineReducers} from'redux';
// import usersReducer from '../userReducer';
// import postsReducer from './postsReducer';
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// const rootReducers=combineReducers({
//     usersState:usersReducer,
//     postsState:postsReducer,
// })
// export default rootReducers;
const redux_1 = require("redux");
const toggleReducer_1 = __importDefault(require("../toggleReducer"));
const inputReducer_1 = __importDefault(require("./inputReducer"));
const rootReducer = (0, redux_1.combineReducers)({
    toggleState: toggleReducer_1.default,
    inputState: inputReducer_1.default,
});
exports.default = rootReducer;
//# sourceMappingURL=rootReducer.js.map