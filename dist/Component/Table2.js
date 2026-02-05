"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
// import { data } from "react-router-dom";
function Table2() {
    const [data, setData] = (0, react_1.useState)('');
    const [result, setResult] = (0, react_1.useState)('');
    //  let data=''
    // var e={
    //   target:{
    //     value:""
    //   }
    // }
    // 
    const handleClick = () => {
        const result = eval(data);
        setResult(result);
        setData('');
    };
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("input", { onChange: (e) => setData(e.target.value), value: data, placeholder: "value" }), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("input", { onChange: (e) => setResult(e.target.value), value: result, placeholder: "value2" }), (0, jsx_runtime_1.jsx)("button", { onClick: handleClick, children: "okay" })] }));
}
exports.default = Table2;
//# sourceMappingURL=Table2.js.map