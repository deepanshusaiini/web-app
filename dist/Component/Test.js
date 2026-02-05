"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importDefault(require("react"));
function Test() {
    const data = [
        { name: "dee", class: "bca", job: "developer" },
        { name: "ak", class: "bca", job: "developer" },
        { name: "dee", class: "bca", job: "developer" },
        { name: "dee", class: "bca", job: "developer" },
        { name: "dee", class: "bca", job: "developer" },
        { name: "dee", class: "bca", job: "developer" },
        { name: "dee", class: "bca", job: "developer" },
        { name: "dee", class: "bca", job: "developer" },
        { name: "dee", class: "bca", job: "developer" },
        { name: "dee", class: "bca", job: "developer" },
        { name: "dee", class: "bca", job: "developer" },
        { name: "dee", class: "bca", job: "developer" },
        { name: "dee", class: "bca", job: "developer" },
    ];
    return ((0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsxs)("table", { border: "1", style: {
                width: "400px",
                height: "100px",
                borderCollapse: "collapse",
                textAlign: "center",
            }, children: [(0, jsx_runtime_1.jsxs)("tr", { children: [(0, jsx_runtime_1.jsx)("th", { children: "name" }), (0, jsx_runtime_1.jsx)("th", { children: "class" }), (0, jsx_runtime_1.jsx)("th", { children: "job" })] }), data.map((item) => ((0, jsx_runtime_1.jsxs)("tr", { children: [(0, jsx_runtime_1.jsx)("td", { children: item.name }), (0, jsx_runtime_1.jsx)("td", { children: item.class }), (0, jsx_runtime_1.jsx)("td", { children: item.job })] })))] }) }));
}
exports.default = Test;
//# sourceMappingURL=Test.js.map