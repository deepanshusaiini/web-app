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
function Form() {
    const [name, setName] = (0, react_1.useState)("");
    const [email, setEmail] = (0, react_1.useState)("");
    const [course, setCourse] = (0, react_1.useState)(0);
    const data = ["html", "css", "js", "React"];
    const handleClick = (e) => {
        const selectedValue = e.target.value;
        console.log(selectedValue);
        setCourse(selectedValue);
        //  if(selectedValue){
        //    alert(`${selectedValue}`)
        //  }
    };
    const onFormSubmit = (e) => {
        // e.preventDefault();
        // setName("Rony");
        // setEmail("ronysaini30gmail.com");
    };
    const render = () => {
        switch (course) {
            case 'html': return (0, jsx_runtime_1.jsx)("h1", { children: "Html" });
            case 'Css': return (0, jsx_runtime_1.jsx)("h1", { children: "Css" });
            case 'js': return (0, jsx_runtime_1.jsx)("h1", { children: "js" });
            case 'React': return (0, jsx_runtime_1.jsx)("h1", { children: "React" });
            case 'Nodejs': return (0, jsx_runtime_1.jsx)("h1", { children: "Node.js" });
            default: return null;
        }
    };
    return ((0, jsx_runtime_1.jsxs)("form", { onSubmit: onFormSubmit, children: [(0, jsx_runtime_1.jsx)("label", {}), " UserName:", (0, jsx_runtime_1.jsx)("input", { required: true, type: "text", value: name, minLength: '4', onChange: (e) => setName(e.target.value) }), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("label", {}), " Email.id:", (0, jsx_runtime_1.jsx)("input", { type: "email", value: email, pattern: '[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$', required: true, onChange: (e) => setEmail(e.target.value) }), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsxs)("select", { value: course, onChange: (e) => handleClick(e), children: [(0, jsx_runtime_1.jsx)("option", { children: "select Course" }), data.map((item) => ((0, jsx_runtime_1.jsx)("option", { children: item })))] }), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsxs)("div", { children: [course == 'Html' && (0, jsx_runtime_1.jsx)("h1", { children: "Html" }), course == 'css' && (0, jsx_runtime_1.jsx)("h1", { children: "Css" }), course == "js" && (0, jsx_runtime_1.jsx)("h1", { children: "js" }), course == "React" && (0, jsx_runtime_1.jsx)("h1", { children: "React" }), course == 'Node.js' && (0, jsx_runtime_1.jsx)("h1", { children: "Node.js" })] }), (0, jsx_runtime_1.jsx)("div", { children: render() }), (0, jsx_runtime_1.jsx)("input", { type: "submit", value: 'Submit' })] }));
}
exports.default = Form;
//# sourceMappingURL=Form.js.map