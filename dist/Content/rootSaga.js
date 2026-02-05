"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = rootSaga;
const effects_1 = require("redux-saga/effects");
const postsSagas_1 = __importDefault(require("./postsSagas"));
const userSagas_1 = __importDefault(require("../userSagas"));
function* rootSaga() {
    yield (0, effects_1.all)([
        (0, userSagas_1.default)(),
        (0, postsSagas_1.default)(),
    ]);
}
//# sourceMappingURL=rootSaga.js.map