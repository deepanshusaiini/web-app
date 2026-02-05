"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importStar(require("react"));
function Todo() {
    const [input, setInput] = (0, react_1.useState)();
    const [list, setList] = (0, react_1.useState)([]);
    const [lastDeleteItem, setLastDeleteItem] = (0, react_1.useState)('');
    const handleAdd = () => {
        if (input !== '') {
            list.push(input);
            setList(list);
            setInput('');
        }
        else {
            alert('please fill');
        }
    };
    const handleRemove = (value) => {
        const filteredList = list.filter(item => item !== value);
        setList(filteredList);
        setInput('');
    };
    //   const handleAdd = () => {
    //     if (input !== "") {
    //       list.push(input);
    //       setList(list);
    //       setInput("");
    //     } else {
    //       alert("Please fill");
    //     }
    // //   //   const newarray=[...list,input]
    // //   //   console.log(newarray)
    // //   //   setList(newarray);
    // //   //   setInput('')
    //   };
    //   const handleRemove = (value, item) => {
    //   const filterList = list.filter((item) => item !== value);
    //   console.log("list is ", filterList);
    //   setList(filterList);
    //   setLastDeleteItem(value);
    //   console.log("item is ", value);
    // };
    const handleEdit = (value) => {
        setInput(value);
    };
    const handleOkay = () => {
        const listCopy = [...list]; //making a copy of arrray... spread operator
        console.log(listCopy);
        listCopy[1] = input;
        setList(listCopy);
        setInput("");
    };
    const handleUndo = () => {
        if (lastDeleteItem) {
            setList([...list, lastDeleteItem]);
            setLastDeleteItem(null);
        }
    };
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("h1", { children: "TODO LIST" }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)("br", {}) }), (0, jsx_runtime_1.jsx)("input", { type: "text", value: input, placeholder: "Add item...", onChange: (data) => setInput(data.target.value), className: "screen" }), (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("button", { className: "addbutton", onClick: () => handleAdd(), children: "Add" }), (0, jsx_runtime_1.jsx)("button", { className: "okay", onClick: () => handleOkay(), children: "Okay" })] }), list.map((item) => ((0, jsx_runtime_1.jsxs)("div", { className: "container", children: [(0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)("h3", { className: "h3", children: item }) }), (0, jsx_runtime_1.jsx)("button", { className: "deletebutton", onClick: () => handleRemove(item), children: "Delete" }), lastDeleteItem && ((0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)("button", { onClick: () => handleUndo(), children: "Undo" }) })), (0, jsx_runtime_1.jsx)("button", { className: "editbutton", onClick: () => handleEdit(item), children: "Edit" })] })))] }));
}
exports.default = Todo;
//# sourceMappingURL=Todo.js.map