"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = inputReducer;
const actions_1 = require("../actions");
const initialState = {
    value: ''
};
function inputReducer(state = initialState, action) {
    //    console.log('pyload,',action.payload)
    switch (action.type) {
        case actions_1.UPDATE_INPUT:
            return { ...state, value: action.payload };
        default:
            return state;
    }
}
//# sourceMappingURL=inputReducer.js.map