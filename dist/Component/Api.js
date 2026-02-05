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
//   import { useEffect, useState } from "react";
//  function Get(){
//      const [data,setData]=useState([]);
//  useEffect(()=>{
//  fetch('https://jsonplaceholder.typicode.com/users')
//  .then(res=>res.json())
//  .then(result=>{
//   setData(result)
//  })
//  },[])
//  useEffect(()=>{
//  const users=async()=>{
//    const response=await fetch('https://jsonplaceholder.typicode.com/users')
//    const data=await response.json()
//    setData(data);
//  }
//  users();
//  },[])
//      return(
//        <div>
//          <h1>Fetched data</h1>
//         <ul>
//          {data.map((user)=>(
//            <li>{user.id}-{user.name}-{user.email}-{user.zip}-{user.website}-{user.address.street}-{user.company.bs}</li>
//          ))}
//         </ul>
//        </div>
//      )
//  }
//  export default Get;
const react_1 = __importStar(require("react"));
const Get = () => {
    const [user, setUser] = (0, react_1.useState)([]);
    const [post, setPost] = (0, react_1.useState)([]);
    const [error, setError] = (0, react_1.useState)(null);
    const outer = () => {
        // return new Promise((resolve, reject) => {
        //   // Simulate an asynchronous operation (e.g., fetching data, timeout)
        // });
        var x = 1;
        const inner = () => {
            console.log(x);
        };
        inner();
    };
    console.log(outer());
    // ASYNC METHOD
    const fetchData = async () => {
        try {
            const posts = await fetch("https://jsonplaceholder.typicode.com/posts");
            const users = await fetch("https://jsonplaceholder.typicode.com/users");
            const [postData, userData] = await Promise.all([posts, users]);
            const post = await postData.json();
            const user = await userData.json();
            setUser(user);
            setPost(post);
        }
        catch (error) {
            setError("error message");
        }
    };
    (0, react_1.useEffect)(() => {
        fetchData();
    }, []);
    if (error) {
        return (0, jsx_runtime_1.jsxs)("div", { children: ["Error: ", error] });
    }
    if (!user) {
        return (0, jsx_runtime_1.jsx)("div", { children: "Loading..." });
    }
    // THEN METHOD
    // useEffect(() => {
    //     const users = "https://jsonplaceholder.typicode.com/users";
    //     const posts = "https://jsonplaceholder.typicode.com/posts";
    //     Promise.all([
    //       fetch(users).then((res) => res.json()),
    //       fetch(posts).then((res) => res.json()),
    //     ])
    //      .then(([ userData,postData]) => {
    //          setUser(userData)
    //          setPost(postData)
    //         })
    //         .catch((error) => {
    //             setError(error)
    //         })
    // }, [])
    // if (error) {
    //     return <div>{error}</div>;
    // }
    // if (!user) {
    //     return <div>Loading...</div>;
    // }
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("h1", { children: "Post Data" }), (0, jsx_runtime_1.jsx)("ul", { children: post.map((post) => ((0, jsx_runtime_1.jsx)("li", { children: post.body }))) }), (0, jsx_runtime_1.jsx)("h1", { children: "User Data" }), (0, jsx_runtime_1.jsx)("ul", { children: user.map((user) => ((0, jsx_runtime_1.jsxs)("li", { children: [user.name, "-", user.email] }))) })] }));
};
exports.default = Get;
//# sourceMappingURL=Api.js.map