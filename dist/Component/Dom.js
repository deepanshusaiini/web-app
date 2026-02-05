"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
// import { useRef } from "react";
// function Dom() {
//     const headingRef = useRef(null);
//     // const headingRef=useRef(null)
//     const changeColor = () => {
//         headingRef.current.innerText = 'green'
//         headingRef.current.style.fontSize = '50px'
//         headingRef.current.style.backgroundColor = 'yellow'
//     }
//     const heading = document.getElementById('title')
//     console.log(heading)
//     // const changeColor=()=>{
//     //     headingRef.current.style.backgroundColor='red'
//     //     headingRef.current.style.fontSize='30px'
//     //     headingRef.current.innerText='blue'
//     // }
//     return (
//         <div>
//             <p id="title">Hii</p>
//             <h1 ref={headingRef}>This is a heading</h1>
//             <button onClick={changeColor}>Change color</button><br />
//             {/* <h1 ref={headingRef}>Hello World</h1>
//     <button onClick={changeColor}>Change color</button> */}
//         </div>
//     )
// }
// export default Dom;
// import { useRef } from "react";
// function Dom (){
// const inputRef=useRef('')
//     const showValue=()=>{
//         alert(inputRef.current.value)
//         console.log(inputRef.current.value)
//     }
//     return(
// <div>
//     <input ref={inputRef} type='text' placeholder="Type Here" ></input>
//     <button onClick={showValue}>Show Input</button>
// </div>
//     )
// } 
// export default Dom;
// import { useRef } from "react";
// function Dom (){
// const headingRef=useRef('')
// const textRef=useRef('')
// const handleChangeText=()=>{
//     headingRef.current.innerText = 'text krte hai hum change..'
// }
// const handleChangeHtml=()=>{
//     textRef.current.innerHTML= '<span> html kr diya change<strong>innerHTML </strong>!</span>';
// }
//     return(
// <div>
//     <h1 ref={headingRef}> This is a heading.</h1>
//     <button onClick={handleChangeText}> innerText Change </button>
//     <div ref={textRef}></div>
//     <button onClick={handleChangeHtml}> (innerHTML) </button>
// </div>
//     )
// } 
// export default Dom;
// import { useRef} from "react";
// function Dom (){
//     const headingRef = useRef('')
//     const handleClick=()=>{
//         headingRef.current.textContent='update text'
//         headingRef.current.style.display='block'
//     }
//     return (
// <div>
//      <h1 ref={headingRef} style={{display:'none',color:'blue'}}>Hidden Text</h1>
//      <button onClick={handleClick}>Update Hidden Text</button>
// </div>
//     )
// }
// export default Dom
// import React from "react";
// function Dom (){
//     const handleClick=(e)=>{
//         console.log('click element:',e.target)
//         alert('you Click',e.target)
//     }
//     return(
// <div>
//     <button onClick={handleClick}>button 1</button>
//     <button onClick={handleClick}>button 2</button>
// </div>
//     )
// } 
// export default Dom;
// import { useRef } from "react";
// function Dom() {
//     const headingRef = useRef(null)
//     const handleClick = () => {
//         alert('Heading Clicked')
//     }
//     const addListener = () => {
//         headingRef.current.addEventListener('click', handleClick);
//         console.log('Listener Added')
//     }
//     const removeListener = () => {
//         const heading = headingRef.current;
//         heading.removeEventListener('click', handleClick);
//         console.log('Listener Removed')
//     }
//     return (
//         <div>
//             <h1 ref={headingRef} style={{ color: 'green', cursor: 'pointer' }}>Click on Me</h1>
//             <button onClick={addListener}>Add Listener</button>
//             <button onClick={removeListener}>Remove Listener</button>
//         </div>
//     )
// }
// export default Dom;
const react_1 = __importDefault(require("react"));
function Dom({ name, age }) {
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("h2", { children: name }), (0, jsx_runtime_1.jsx)("p", { children: age })] }));
}
// usage
(0, jsx_runtime_1.jsx)(Dom, { name: "Rony", age: 25 });
exports.default = Dom;
//# sourceMappingURL=Dom.js.map