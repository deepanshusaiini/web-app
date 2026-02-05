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
const Input_1 = __importDefault(require("./Input"));
const label_1 = require("./label");
const ButtonSignin_1 = require("../assets/ButtonSignin");
function HomePage() {
    const [input, setInput] = (0, react_1.useState)("");
    const [password, setPassword] = (0, react_1.useState)("");
    //  const [name,setName]=useState('')
    // const items=[type='text',
    //   placehoder='Name',
    //   value={name}]
    return ((0, jsx_runtime_1.jsxs)("div", { className: "screen", children: [(0, jsx_runtime_1.jsxs)("div", { className: "left-side", children: [(0, jsx_runtime_1.jsxs)("span", { className: "cube", children: [(0, jsx_runtime_1.jsx)("img", { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyuTIb8BS7fdEayZ5sE9S40847WbaMajLjVg&s", style: {
                                    height: "30px"
                                } }), "CubeFactory"] }), (0, jsx_runtime_1.jsx)("h2", { className: "title", children: "Welcome back" }), (0, jsx_runtime_1.jsx)("p", { className: "subtitle", children: "Please enter your details" }), (0, jsx_runtime_1.jsxs)("button", { className: "first-btn", children: [" ", (0, jsx_runtime_1.jsx)("img", { src: "https://img.icons8.com/?size=48&id=17949&format=png", className: "logo" }), "Sign in with Google"] }), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)(ButtonSignin_1.Buttonsignin, { backgroundColor: 'yellow', value: "Submit", color: "blue", onClick: () => alert("Submit Clicked") }), (0, jsx_runtime_1.jsx)(ButtonSignin_1.Buttonsignin, { backgroundColor: 'White', value: "Cancel", color: "red", onClick: () => alert("Cancel Clicked") }), (0, jsx_runtime_1.jsx)(ButtonSignin_1.Buttonsignin, { value: "Confirm", color: "green", onClick: () => alert("Confirm Clicked") }), (0, jsx_runtime_1.jsxs)("div", { className: 'or-divider', children: [(0, jsx_runtime_1.jsx)("hr", { className: 'line' }), (0, jsx_runtime_1.jsx)("span", { className: 'or-text', children: "or" }), (0, jsx_runtime_1.jsx)("hr", { className: 'line' })] }), (0, jsx_runtime_1.jsxs)("div", { className: "input-container", children: [(0, jsx_runtime_1.jsx)(label_1.Label, { value: "Email address" }), (0, jsx_runtime_1.jsx)(Input_1.default, { value: input, onChange: (e) => setInput(e) })] }), (0, jsx_runtime_1.jsxs)("div", { className: "input-container", children: [(0, jsx_runtime_1.jsx)(label_1.Label, { value: "Password" }), (0, jsx_runtime_1.jsx)(Input_1.default, { value: password, onChange: (e) => setPassword(e) }), (0, jsx_runtime_1.jsx)("br", {})] }), (0, jsx_runtime_1.jsx)(Input_1.default, {}), (0, jsx_runtime_1.jsxs)("div", { className: "options", children: [(0, jsx_runtime_1.jsxs)("div", { className: "remember", children: [(0, jsx_runtime_1.jsx)("input", { type: "checkbox" }), (0, jsx_runtime_1.jsx)("label", { children: "Remember for 30 days" })] }), (0, jsx_runtime_1.jsx)("a", { className: "forgot", children: "Forgot password? " })] }), (0, jsx_runtime_1.jsx)("button", { className: "signin-btn", children: "signup" }), (0, jsx_runtime_1.jsxs)("p", { className: "sign-up", children: ["Don't have an account?", (0, jsx_runtime_1.jsx)("a", { children: "sign up" })] })] }), (0, jsx_runtime_1.jsx)("div", { className: "right-side", children: (0, jsx_runtime_1.jsxs)("div", { className: "overlay", children: [(0, jsx_runtime_1.jsx)("h1", { children: "Bring your ideas to life." }), (0, jsx_runtime_1.jsx)("p", { children: "Sign up for free and enjoy acccess to all features for 30 days.No credit card required." })] }) })] })
    // <div className="splitScreen">
    //     <div className="left-side"></div>
    //     <div className='right-side'></div>
    // </div>
    );
}
exports.default = HomePage;
//# sourceMappingURL=HomePage.js.map