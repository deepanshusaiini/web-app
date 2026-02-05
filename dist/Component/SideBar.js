"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importDefault(require("react"));
function SideBar({ storyArray }) {
    return ((0, jsx_runtime_1.jsx)("div", { className: "sidebar", children: storyArray.map((data) => ((0, jsx_runtime_1.jsxs)("li", { className: "sidebar-data", children: [(0, jsx_runtime_1.jsx)("img", { src: data.img, className: "side-pic" }), (0, jsx_runtime_1.jsx)("span", { className: "text", children: data.name })] }))) }));
}
exports.default = SideBar;
//# sourceMappingURL=SideBar.js.map