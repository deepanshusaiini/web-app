"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importDefault(require("react"));
const AdminPanel = ({ admin }) => {
    const { name, email, role } = admin.getProfile();
    return ((0, jsx_runtime_1.jsxs)("div", { style: { border: '1px solid gray', padding: 20 }, children: [(0, jsx_runtime_1.jsxs)("h2", { children: ["Welcome ", name, " "] }), (0, jsx_runtime_1.jsxs)("p", { children: ["Email:", email] }), (0, jsx_runtime_1.jsx)("p", { children: role })] }));
};
exports.default = AdminPanel;
//# sourceMappingURL=AdminPanel.js.map