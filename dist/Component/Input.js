"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
// import React, { useState } from "react";
function Input({ value, onChange }) {
    //const [name, setName] = useState('');
    return ((0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)("input", { type: "text", placeholder: "Enter Your Name", value: value, onChange: (e) => onChange(e.target.value) }) }));
}
exports.default = Input;
//# sourceMappingURL=Input.js.map