"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importDefault(require("react"));
function Prc() {
    const aryOfObject = [
        { id: 1, name: "deepanshu", class: "bca", age: 22, gender: "male" },
        { id: 2, name: "Rithik", class: "b.a", age: 20, gender: "male" },
        { id: 3, name: "Akshay", class: "b.com", age: 20, gender: "male" },
        { id: 4, name: "Aryan", class: "mca", age: 29, gender: "male" },
        { id: 5, name: "sunil", class: "m.b.a", age: 28, gender: "male" },
        { id: 6, name: "Pradeep", class: "m.com", age: 28, gender: "male" },
        { id: 7, name: "himanshu", class: "m.a", age: 21, gender: "male" },
        { id: 8, name: "utkarsh", class: "b.e.d", age: 22, gender: "male" },
        { id: 9, name: "Antriksh", class: "b.sc", age: 18, gender: "male" },
        { id: 10, name: "aryan", class: "mca", age: 29, gender: "male" },
        { id: 11, name: "mahendra", class: "m.b.a", age: 28, gender: "male" },
        { id: 12, name: "virat", class: "m.com", age: 28, gender: "male" },
        { id: 13, name: "Rohit", class: "m.a", age: 21, gender: "male" },
        { id: 14, name: "m.s", class: "b.e.d", age: 22, gender: "male" },
        { id: 15, name: "mahi", class: "b.sc", age: 18, gender: "male" },
        { id: 16, name: "Anjali", class: "m.sc", age: 22, gender: "female" },
        { id: 17, name: "sara", class: "m.sc", age: 22, gender: "female" },
    ];
    const handleAlert = (item) => {
        alert(item.id.name);
    };
    return aryOfObject.map((item) => ((0, jsx_runtime_1.jsx)("button", { onClick: () => handleAlert(item), children: (0, jsx_runtime_1.jsxs)("ul", { children: [(0, jsx_runtime_1.jsx)("li", { children: item.id }), (0, jsx_runtime_1.jsx)("li", { children: item.name }), (0, jsx_runtime_1.jsx)("li", { children: item.class }), (0, jsx_runtime_1.jsx)("li", { children: item.age }), (0, jsx_runtime_1.jsx)("li", { children: item.gender })] }) })));
}
exports.default = Prc;
//# sourceMappingURL=Prc.js.map