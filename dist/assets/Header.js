"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
//<h1></h1>tag example
// import React from "react";
// function Header(){
//     return(
//         <h1>Head hai hum</h1>
//     )
// }
// export default Header;
//props example
// import React from "react";
// function Header({ title }) {
//   return (
//     <p>{title}</p>
//   )
// }
// export default Header;
//Rendering List
// import React from "react";
// const Header=({items})=>{
//   return(
//     <ul>
//       {items.map((item)=>(
//         <li>{item}</li>
//        ))}
//     </ul>
//   )
// }
// export default Header;
//conditinal Rendering
const react_1 = __importDefault(require("react"));
const Header = ({ items }) => {
    return ((0, jsx_runtime_1.jsx)("div", { children: items.length > 0 ? (items.map((item) => ((0, jsx_runtime_1.jsx)("h2", { children: item })))) : ((0, jsx_runtime_1.jsx)("p", { children: "Items Not Found...." })) }));
};
exports.default = Header;
//# sourceMappingURL=Header.js.map