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
const axios_1 = __importDefault(require("axios"));
const react_router_dom_1 = require("react-router-dom");
function Posts() {
    const [posts, setPosts] = (0, react_1.useState)([]);
    const navigate = (0, react_router_dom_1.useNavigate)();
    const getPost = () => {
        axios_1.default
            .get("https://jsonplaceholder.typicode.com/posts")
            .then((response) => {
            console.log(response.data);
            setPosts(response.data);
        });
    };
    // getPost()
    (0, react_1.useEffect)(() => {
        getPost();
    }, []);
    const handleClick = (id) => {
        navigate(`/Detail/${id}`);
    };
    return ((0, jsx_runtime_1.jsx)("div", { className: "Post", children: (0, jsx_runtime_1.jsxs)("table", { className: "my-table", children: [(0, jsx_runtime_1.jsx)("thead", { children: (0, jsx_runtime_1.jsxs)("tr", { children: [(0, jsx_runtime_1.jsx)("th", { className: "id-col", children: "ID" }), (0, jsx_runtime_1.jsx)("th", { className: "title-col", children: "Title" }), (0, jsx_runtime_1.jsx)("th", { className: "body-col", children: "Body" })] }) }), (0, jsx_runtime_1.jsx)("tbody", { children: posts.map((post) => ((0, jsx_runtime_1.jsxs)("tr", { onClick: () => handleClick(post.id), children: [(0, jsx_runtime_1.jsx)("td", { children: post.id }), (0, jsx_runtime_1.jsx)("td", { children: post.title }), (0, jsx_runtime_1.jsx)("td", { children: post.body })] }))) })] }) }));
}
exports.default = Posts;
//# sourceMappingURL=Posts.js.map