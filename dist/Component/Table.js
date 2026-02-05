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
//import { useLocation } from "react-router-dom";
//import image1 from "./images/image1.jpg";
//import image2 from "./images/image2.jpg";
//import image3 from "./images/image3.jpg";
//import image4 from "./images/image4.jpg";
//import image5 from "./images/image5.jpg";
function Table() {
    //const location = useLocation();
    //console.log(location?.state);
    const [TabelData, setTableData] = (0, react_1.useState)([2, 3, 4, 4]);
    // const[data,setData]=useState([{laptop:'macbook',storage:'1tb'}])
    // const [value,setValue]=useState('saini')
    // let var const
    // let value; //declare
    //  value='saini' // initialization
    //   value='deepak'//assignemt with new value or update the value
    //   value='roni'
    //   console.log('Print value-',value);
    //    const ary=[{name:'deep',cast:'saini'},{name:'roni',cast:'takiyan'},{name:'shivam',cast:'singh'}];
    //      const ary=[2,3,5,8]
    //    {ary.map((i)=>(
    //     <li>{i}</li>
    //    ))}
    //    console.log(ary)
    // let value ;             //declare a variable
    // let value='deepanshu';  // initialization
    // value='saini' ;          //reassignment
    const handleSubmit = () => {
        // setValue("shivam")
        // console.log('Print value after setting-',value);
        TabelData.push("deepanshu"); //
        setTableData(TabelData);
        console.log(TabelData);
    };
    const handleEvent = () => {
        TabelData.pop();
        setTableData(TabelData);
        console.log(TabelData);
    };
    const handleAdd = () => {
        TabelData.unshift({ carname: "i20" });
        setTableData(TabelData);
        console.log(TabelData);
    };
    const handleRemove = () => {
        TabelData.shift();
        setTableData(TabelData);
        console.log(TabelData);
    };
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsxs)("table", { border: "1", style: {
                    width: "100",
                    height: "100",
                    padding: "20",
                    borderCollapse: "collapse",
                }, children: [(0, jsx_runtime_1.jsx)("img", { src: require('./images/image1.jpg'), alt: "image", style: { height: 50, width: 25, borderRadius: 20 } }), (0, jsx_runtime_1.jsxs)("tr", { children: [(0, jsx_runtime_1.jsx)("th", { children: "Name" }), (0, jsx_runtime_1.jsx)("th", { children: "Email" }), (0, jsx_runtime_1.jsx)("th", { children: "Age" })] }), TabelData.map((item) => ((0, jsx_runtime_1.jsxs)("tr", { children: [(0, jsx_runtime_1.jsx)("td", { children: item.Name }), (0, jsx_runtime_1.jsx)("td", { children: item.Email }), (0, jsx_runtime_1.jsx)("td", { children: item.Age })] }, item)))] }), (0, jsx_runtime_1.jsx)("button", { style: { width: 100, height: 45 }, onClick: handleSubmit, children: "Addbutton" }), (0, jsx_runtime_1.jsx)("button", { style: { width: 100, height: 45, padding: 5 }, onClick: handleEvent, children: "Deletebutton" }), " ", (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("button", { onClick: handleAdd, style: { width: 80, height: 40 }, children: "Add" }), (0, jsx_runtime_1.jsx)("button", { onClick: handleRemove, style: { width: 80, height: 40 }, children: "Remove" })] }));
}
exports.default = Table;
//# sourceMappingURL=Table.js.map