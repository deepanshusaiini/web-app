"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
// import { useState } from "react";
const react_router_dom_1 = require("react-router-dom");
//import { Link } from "react-router-dom";
const react_router_dom_2 = require("react-router-dom");
function Received() {
    const navigate = (0, react_router_dom_1.useNavigate)();
    const handleSubmit = () => {
        navigate("/Registration");
    };
    const location = (0, react_router_dom_2.useLocation)();
    console.log("getLocation", location?.state);
    const { value, inputValue } = location.state || {};
    // const onClick=(name)=>{
    // console.log('onClick',name)
    // }
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsxs)("p", { children: ["Get input:", value] }), (0, jsx_runtime_1.jsxs)("p", { children: ["Get Password:", inputValue] }), (0, jsx_runtime_1.jsx)("button", { onClick: () => handleSubmit(), children: "Nextpage" })] }));
}
exports.default = Received;
//# sourceMappingURL=Received.js.map