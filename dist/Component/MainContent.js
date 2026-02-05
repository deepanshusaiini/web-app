"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importDefault(require("react"));
function MainContent({ main }) {
    return ((0, jsx_runtime_1.jsx)("div", { className: 'content', children: main.map((item) => ((0, jsx_runtime_1.jsxs)("div", { className: 'story-option', children: [(0, jsx_runtime_1.jsx)("img", { src: item.img, className: 'story-icon' }), (0, jsx_runtime_1.jsx)("span", { className: 'content-text', children: item.text })] }))) }));
}
exports.default = MainContent;
//# sourceMappingURL=MainContent.js.map