"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importDefault(require("react"));
const react_2 = require("react");
const App_1 = require("../App");
const react_router_dom_1 = require("react-router-dom");
const Splash = () => {
    const navigate = (0, react_router_dom_1.useNavigate)();
    (0, react_2.useEffect)(() => {
        setTimeout(() => {
            const data = JSON.parse(localStorage.getItem(App_1.USER));
            console.log("data", data);
            if (data) {
                navigate("/Dashboard");
            }
            else {
                navigate("/Login");
            }
        }, 1000);
    }, []);
    return (0, jsx_runtime_1.jsx)("h1", { children: "Loading..." });
};
exports.default = Splash;
//# sourceMappingURL=Splash.js.map