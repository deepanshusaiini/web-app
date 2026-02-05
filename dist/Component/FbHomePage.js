"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importStar(require("react"));
const MainContent_1 = __importDefault(require("./MainContent"));
const Stories_1 = __importDefault(require("./Stories"));
const Post_1 = __importDefault(require("./Post"));
const SideBar_1 = __importDefault(require("./SideBar"));
const RightSide_1 = __importDefault(require("./RightSide"));
const constants_1 = require("../assets/constants");
const HomeContent_1 = __importDefault(require("./HomeContent"));
const VideoContent_1 = __importDefault(require("./VideoContent"));
const NavBar_1 = __importDefault(require("./NavBar"));
const MarketContent_1 = __importDefault(require("./MarketContent"));
const GroupContent_1 = __importDefault(require("./GroupContent"));
const GameContent_1 = __importDefault(require("./GameContent"));
function FbHomePage() {
    const [active, setActive] = (0, react_1.useState)("home");
    return ((0, jsx_runtime_1.jsxs)("div", { className: "fullcontainer", children: [(0, jsx_runtime_1.jsx)(NavBar_1.default, { setActive: setActive }), (0, jsx_runtime_1.jsx)(SideBar_1.default, { storyArray: constants_1.data.slides }), (0, jsx_runtime_1.jsxs)("div", { className: "main-content", children: [active == "home" &&
                        (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(MainContent_1.default, { main: constants_1.data.MainData }), (0, jsx_runtime_1.jsx)(Stories_1.default, { storys: constants_1.data.StoriesData }), (0, jsx_runtime_1.jsx)(Post_1.default, { posts: constants_1.data.PostData })] }), active == 'video' && (0, jsx_runtime_1.jsx)(VideoContent_1.default, {}), active == 'markets' && (0, jsx_runtime_1.jsx)(MarketContent_1.default, {}), active == 'groups' && (0, jsx_runtime_1.jsx)(GroupContent_1.default, {}), active == 'games' && (0, jsx_runtime_1.jsx)(GameContent_1.default, {})] }), (0, jsx_runtime_1.jsx)(RightSide_1.default, { contact: constants_1.data.contactData })] }));
}
exports.default = FbHomePage;
//# sourceMappingURL=FbHomePage.js.map