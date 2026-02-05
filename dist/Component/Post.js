"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importDefault(require("react"));
const Posts_1 = __importDefault(require("./Posts"));
const Post = ({ posts }) => {
    return ((0, jsx_runtime_1.jsx)("div", { className: "post-container", children: posts.map((post) => ((0, jsx_runtime_1.jsxs)("div", { className: "post", children: [(0, jsx_runtime_1.jsxs)("div", { className: 'post-header', children: [(0, jsx_runtime_1.jsx)("img", { src: post.profileImage, alt: 'Profile', className: 'profile-pic' }), (0, jsx_runtime_1.jsx)("h3", { children: post.name })] }), (0, jsx_runtime_1.jsx)("p", { className: 'post-text', children: post.text }), (0, jsx_runtime_1.jsx)("img", { src: post.postImage, className: 'post-image' })] }))) }));
};
exports.default = Post;
//# sourceMappingURL=Post.js.map