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
// import { useNavigate } from "react-router-dom";
function Registration() {
    const [username, setUserName] = (0, react_1.useState)("");
    const [email, setEmail] = (0, react_1.useState)("");
    const [password, setPassword] = (0, react_1.useState)("");
    const [name, setName] = (0, react_1.useState)("");
    const [gender, setGender] = (0, react_1.useState)("");
    const [age, setAge] = (0, react_1.useState)("");
    const [description, setDescription] = (0, react_1.useState)("");
    (0, jsx_runtime_1.jsx)("input", { type: 'number', placeholder: "Age", value: age, onChange: (e) => setAge(e.target.value) });
    console.log({ username, email, password, name, gender, age, description });
    const getPost = async () => {
        // const url = "https://jsonplaceholder.typicode.com/posts";
        await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                'username': username,
                'email': email,
                'password': password,
                'name': name,
                'gender': gender,
                'age': age,
                'description': description,
            })
        })
            .then((resp) => resp.json())
            .then((response) => {
            // setPosts(response);
            console.log("post data is-", response);
        });
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: " Register-container", children: [(0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)("h1", { children: "Registration Form" }) }), (0, jsx_runtime_1.jsx)("hr", {}), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)("input", { className: "inputfirstname", onChange: (e) => setUserName(e.target.value), value: username, type: "text", placeholder: "username" }) }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)("input", { required: true, className: "inputlastname", onChange: (e) => setEmail(e.target.value), value: email, type: 'text', 
                    // type="email"
                    placeholder: "email" }) }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)("input", { className: "inputEmail", onChange: (e) => setPassword(e.target.value), value: password, type: "password", placeholder: "password" }) }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)("input", { className: "inputRollno", onChange: (e) => setName(e.target.value), value: name, type: "text", placeholder: "name" }) }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsxs)("select", { className: "inputCourse", onChange: (e) => setGender(e.target.value), value: gender, children: [(0, jsx_runtime_1.jsx)("option", { children: "Gender" }), (0, jsx_runtime_1.jsx)("option", { children: "Male" }), (0, jsx_runtime_1.jsx)("option", { children: "female" }), (0, jsx_runtime_1.jsx)("option", { children: "other" })] }) }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)("input", { className: "inputMobileno", maxLength: '10', onChange: (e) => setAge(e.target.value), value: age, type: "text", placeholder: "age" }) }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)("input", { className: "inputMobileno", maxLength: '10', onChange: (e) => setDescription(e.target.value), value: description, type: "text", placeholder: "description" }) }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)("button", { className: "ButtonSubmit", onClick: getPost, children: "Submit" }) })] }));
}
exports.default = Registration;
//# sourceMappingURL=Registration.js.map