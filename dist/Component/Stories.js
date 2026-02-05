"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importDefault(require("react"));
const Stories = ({ storys }) => {
    return ((0, jsx_runtime_1.jsx)("div", { className: "stories-container", children: storys.map((story) => ((0, jsx_runtime_1.jsxs)("div", { className: `story ${story.isCreateStory ? "Create-Story" : ""}`, children: [(0, jsx_runtime_1.jsx)("img", { src: story.storyImage, className: "story-image" }), (0, jsx_runtime_1.jsx)("img", { src: story.profileImage, className: "profile-image" }), story.isCreateStory && (0, jsx_runtime_1.jsx)("div", { className: "plus-sign", children: "+" }), (0, jsx_runtime_1.jsx)("p", { className: "story-text", children: story.isCreateStory ? "Create Story" : story.name })] }))) }));
};
exports.default = Stories;
//# sourceMappingURL=Stories.js.map