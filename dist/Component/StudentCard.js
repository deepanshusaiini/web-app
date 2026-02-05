"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importDefault(require("react"));
function StudentCard({ student }) {
    const { name, email, course } = student.getProfile(); //object destructing
    return ((0, jsx_runtime_1.jsxs)("div", { style: { border: "1px solid gray", margin: 10, padding: 20 }, children: [(0, jsx_runtime_1.jsx)("h3", { children: name }), (0, jsx_runtime_1.jsxs)("p", { children: ["Email:", email] }), (0, jsx_runtime_1.jsxs)("p", { children: ["Course:", course] })] }));
}
exports.default = StudentCard;
//# sourceMappingURL=StudentCard.js.map