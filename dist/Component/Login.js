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
const App_1 = require("../App");
const react_router_dom_1 = require("react-router-dom");
const react_router_dom_2 = require("react-router-dom");
function Login() {
    const navigate = (0, react_router_dom_2.useNavigate)();
    const [name, setName] = (0, react_1.useState)("");
    const [password, setPassword] = (0, react_1.useState)("");
    const [pass, setPass] = (0, react_1.useState)();
    const [match, setMatch] = (0, react_1.useState)();
    const [showpassword, setShowPassword] = (0, react_1.useState)();
    const [remember, setRemember] = (0, react_1.useState)('');
    // console.log("login page");
    const handleLogin = () => {
        // navigate("/Dashboard");
        // setIsLoggedIn(true);
        // setRemember(false)
    };
    // const saveData = () => {
    // useEffect(() => {
    //   if (remember) {
    //     localStorage.setItem(USER, JSON.stringify({ name, password }));
    //   } else {
    //     localStorage.removeItem(USER);
    //   }
    // }, [remember]);}
    // }
    (0, react_1.useEffect)(() => {
        if (password !== '' && pass !== '') {
            setMatch(password === pass);
        }
        else {
            setMatch(false);
        }
    }, [password, pass]);
    const onChangeValue = (e) => {
        const value = e.target.checked; //get value true or false
        console.log('value is ', value);
        setRemember(value);
        if (value) {
            console.log("VALUE is true-", value);
            localStorage.setItem(App_1.USER, JSON.stringify({ value }));
        }
        else {
            console.log("VALUE is false-", value);
            localStorage.removeItem(App_1.USER);
        }
        console.log("remember", remember);
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: "form-container", children: [(0, jsx_runtime_1.jsx)("h1", { children: "Login" }), (0, jsx_runtime_1.jsx)("hr", {}), (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("input", { onChange: (e) => setName(e.target.value), className: "input1", value: name, type: "text", "min-length": '4', placeholder: "username", required: true }), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("br", {})] }), (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("input", { onChange: (e) => setPassword(e.target.value), value: password, required: true, 
                        // type='password'
                        type: showpassword ? 'text' : 'password', className: "input2", placeholder: "password" }), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("input", { onChange: (e) => setPass(e.target.value), value: pass, required: true, type: 'pass', className: "input2", placeholder: "pass" })] }), match && (0, jsx_runtime_1.jsx)("p", { children: " Password Match " }), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)("button", { className: "button2", onClick: handleLogin, children: "Login" }) }), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("input", { type: "checkbox", checked: remember, onChange: onChangeValue }), "RememberMe"] }), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("button", { onClick: () => setShowPassword(!showpassword), children: showpassword ? 'Hidepassword' : 'showpassword' }), (0, jsx_runtime_1.jsx)("div", {})] }));
}
exports.default = Login;
//# sourceMappingURL=Login.js.map