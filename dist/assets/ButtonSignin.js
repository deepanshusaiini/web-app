"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Buttonsignin = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const Buttonsignin = ({ value, onClick, color, backgroundColor }) => {
    return ((0, jsx_runtime_1.jsx)("button", { style: {
            backgroundColor: backgroundColor,
            color: color,
            padding: "10px",
            width: "200px",
        }, onClick: onClick, children: value }));
};
exports.Buttonsignin = Buttonsignin;
//# sourceMappingURL=ButtonSignin.js.map