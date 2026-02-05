"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
// // import { useEffect } from "react";
// // function Hoisting (){
// //     useEffect(()=>{
// //      console.log('value of before declaration is ',a)
// //      var a=10;
// //      console.log('value of after declaration is ',a)
// //      sayHeloo();
// //      function sayHeloo(){
// //         console.log('hello from hoisted function')
// //      }
// //      try{
// //         console.log(b)
// //      }catch (error){
// //         console.log('Error with let hoisting',error.message)
// //      }
// //      let b=20;
// //      console.log('value of declaration is ',b)
// //      try{
// //         console.log(c);
// //      }catch(error){
// //         console.log('textError',error.message)
// //      }
// //      const c=50;
// //      console.log('after declaration of const c',c)
// //     },[])
// //     return( 
// // <div>
// // </div>
// //     )
// // }
// // export default Hoisting;
//  import React, { useState } from "react";
//  function Hoisting(){
//      const [income,setIncome]=useState('')
//      const [expense,setExpense]=useState('')
//      const addIncome=()=>{
//                var newIncome=500;
//      }
//  return(
//      <div>
// addIncome();
//      </div>
//  )
//  }
//  export default Hoisting;
const react_1 = require("react");
function Hoisting() {
    const [darkMode, setDarkMode] = (0, react_1.useState)(false);
    (0, react_1.useEffect)(() => {
        const savedTheme = localStorage.getItem('darkMode') === 'true';
        setDarkMode(savedTheme);
    }, []);
    (0, react_1.useEffect)(() => {
        localStorage.setItem('darkMode', darkMode);
    }, [darkMode]);
    return ((0, jsx_runtime_1.jsxs)("button", { onClick: () => setDarkMode(prev => !prev), children: ["Toggle Theme (Current: ", darkMode ? 'Dark' : 'Light', ")"] }));
}
exports.default = Hoisting;
//# sourceMappingURL=Hoisting.js.map