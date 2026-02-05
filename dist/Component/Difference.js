"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importDefault(require("react"));
function Difference() {
    //   let b = 'deepanshu';
    //  1.var d='kkkk'
    // 2.if(true){
    //     var d='ffff'
    // }
    // console.log(d)
    // 3.const arrow=()=>{
    //    d =666;
    // }
    // arrow();
    // console.log(d)
    let b = 'roni';
    if (true) {
        let b = 'saini';
        console.log(b);
    }
    //  const data=()=>{
    //  b='deepanshu';
    //  console.log(b)
    // }
    // data();
    // const m = 44;
    //   const data = () => {
    //    let  m = 44;
    //     console.log(m);
    //   };
    //   data();
    return ((0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)("h2", { children: b }) }));
}
exports.default = Difference;
//# sourceMappingURL=Difference.js.map