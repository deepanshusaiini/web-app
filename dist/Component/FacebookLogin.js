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
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importStar(require("react"));
const react_router_dom_1 = require("react-router-dom");
function FacebookLogin() {
    const [email, setEmail] = (0, react_1.useState)('');
    const [password, setPassword] = (0, react_1.useState)('');
    const navigate = (0, react_router_dom_1.useNavigate)();
    const handleSubmit = () => {
        navigate('/FacebookSignUp', { state: { email, password } });
    };
    const handleChange = () => {
        navigate('/FindAccount', { state: { email, password } });
    };
    const handleNext = () => {
        navigate('/FbHomePage', { state: { email, password } });
    };
    return ((0, jsx_runtime_1.jsx)("div", { className: 'fb-container', children: (0, jsx_runtime_1.jsxs)("div", { className: 'fb-left', children: [(0, jsx_runtime_1.jsx)("h1", { children: "facebook" }), (0, jsx_runtime_1.jsx)("p", { children: "facebook helps you connect and share with the people in your life." }), (0, jsx_runtime_1.jsxs)("div", { className: 'fb-right', children: [(0, jsx_runtime_1.jsxs)("div", { className: 'login-box', children: [(0, jsx_runtime_1.jsx)("input", { type: 'email', value: email, placeholder: 'Email address or phone number', onChange: (e) => setEmail(e.target.value) }), (0, jsx_runtime_1.jsx)("input", { type: 'password', value: password, placeholder: 'password', onChange: (e) => setPassword(e.target.value) }), (0, jsx_runtime_1.jsx)("button", { className: "login-btn", onClick: handleNext, children: "Log in" }), (0, jsx_runtime_1.jsx)("a", { className: "forgot", onClick: handleChange, children: "Forgotten password?" }), (0, jsx_runtime_1.jsx)("hr", {}), (0, jsx_runtime_1.jsx)("button", { className: "create-account", onClick: handleSubmit, children: "Create new account" })] }), (0, jsx_runtime_1.jsxs)("p", { className: 'create-page', children: [(0, jsx_runtime_1.jsx)("a", { children: "Create a Page " }), "for a celebrity,brand or business."] })] })] }) }));
}
exports.default = FacebookLogin;
//# sourceMappingURL=FacebookLogin.js.map