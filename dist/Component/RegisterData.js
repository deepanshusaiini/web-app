"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importDefault(require("react"));
//import { Link } from "react-router-dom";
const react_router_dom_1 = require("react-router-dom");
const react_router_dom_2 = require("react-router-dom");
function RegisterData() {
    const navigate = (0, react_router_dom_1.useNavigate)();
    const handleSubmit = () => {
        navigate('/Table');
    };
    const location = (0, react_router_dom_2.useLocation)();
    console.log(location?.state);
    const { inputValue1, inputValue2, inputValue3, inputValue4, inputValue5, inputValue6, inputValue7 } = location.state || {};
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsxs)("p", { children: ["Firstname:", inputValue1] }), (0, jsx_runtime_1.jsxs)("p", { children: ["lastname:", inputValue2] }), (0, jsx_runtime_1.jsxs)("p", { children: ["Email:", inputValue3] }), (0, jsx_runtime_1.jsxs)("p", { children: ["Roll no:", inputValue4] }), (0, jsx_runtime_1.jsxs)("p", { children: ["Dob:", inputValue5] }), (0, jsx_runtime_1.jsxs)("p", { children: ["Mobile.no:", inputValue6] }), (0, jsx_runtime_1.jsxs)("p", { children: ["Course:", inputValue7] }), (0, jsx_runtime_1.jsx)("button", { onClick: handleSubmit, children: " Nextpage" })] }));
}
;
exports.default = RegisterData;
//# sourceMappingURL=RegisterData.js.map