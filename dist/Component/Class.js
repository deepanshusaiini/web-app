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
class Header extends react_1.default.Component {
    constructor() {
        super();
        this.state = { color: 'red' };
    }
    componentDidMount() {
        setTimeout(() => {
            this.setState({ color: 'yellow' });
        }, 1000);
    }
    render() {
        return ((0, jsx_runtime_1.jsxs)("h1", { children: ["My Favourite Color is ", this.state.color] }));
    }
}
exports.default = Header;
// import React ,{Component} from 'react';
// class UserData extends Component{
//     constructor(){
//         super();
//         this.state=
//         {
//             user:[]
//         }
//     }
//     componentDidMount(){
//         fetch('https://jsonplaceholder.typicode.com/users')
//         .then(res=>res.json())
//         .then(data=>{
//             this.setState({user:data})
//         })
//     }
//     render(){
//         return(
//             <div>
//                 <ul>
//                 {this.state.user.map((user) => (
//                      <li>{user.name}</li>
//                 ))}
//              </ul>
//             </div>
//         )
//     }
// }
// export default UserData;
// import React from 'react';
// class MyComponent extends React.Component {
// constructor(){
//   super()
//   this.state={count:0}
// }
//       increment=()=>{
//       this.setState((prevState)=>({count:prevState.count+1}))
//       };
// render(){
//   return(
//     <div>
//       <h1>this.count:{this.state.count}</h1>
//       <button onClick={this.increment}>Add</button>
//     </div>
//   )
// }
// }
// export default MyComponent;
// import React, { Component } from "react";
// class fetchOnUpdate extends Component {
//   constructor() {
//     super();
//     this.state = {
//       count: 0,
//       user: []
//     }
//   }
//   componentDidUpdate( prevState) {
//     if (prevState.count !== this.state.count) {
//       fetch('https://jsonplaceholder.typicode.com/users')
//         .then(res => res.json())
//         .then(data => {
//           this.setState({ user:data })
//           console.log({ data })
//         })
//         .catch((error) => console.log('Error', error))
//     }
//   }
//   increment = () => {
//     this.setState((prevState) => ({ count: prevState.count + 1 }))
//   };
//   render() {
//     return (
//       <div>
//         <h2>Fetch Api</h2>
//         <h3>Todo :{this.state.count} </h3>
//         <button onClick={this.increment}>Increment</button>
//         {this.state.user && <p><b>Title:</b>{this.state.user.data.title}</p>}
//       </div>
//     )
//   }
// }
// export default fetchOnUpdate;
// import React from 'react';
// class Timer extends React.Component {
//     componentDidMount() {
//         this.timer = setInterval(() => {
//             console.log("Running...");
//         });
//     }
//     componentWillUnmount() {
//         clearInterval(this.timer)
//         console.log('unMount')
//     }
//     render() {
//         return <h2>Timer Running...</h2>;
//     }
// }
// export default Timer;
// import React from "react";
// class ComponentOne extends React.Component {
//     componentWillUnmount() {
//         alert("The component is going to be unmounted");
//     }
//     render() {
//         return <h1>Hello Geeks!</h1>;
//     }
// }
// class App extends React.Component {
//     state = { display: true };
//     delete = () => {
//         this.setState({ display: false });
//     };
//     render() {
//         return (
//             <div>
//                 {this.state.display && <ComponentOne />}
//                 <button onClick={this.delete}>
//                     Delete the component
//                 </button>
//             </div>
//         );
//     }
// }
// export default App;
//Api call Method
//Api call Method
// import React from 'react';
// class DataFetcher extends React.Component {
//     constructor(props) {
//         super(props);
//         this.state = {
//             data: null,
//             loading: true,
//             error: null,
//         };
//     }
//     componentDidMount(Ok) {
//         fetch('https://jsonplaceholder.typicode.com/posts/1') // Replace with valid API URL
//             .then(response => {
//               if(response!==Ok){
//                     throw new Error('Network response was not ok');
//                 }
//                 return response.json();
//             })
//             .then(data => {
//                 this.setState({data,loading:false}) 
//             })
//             .catch(error => {
//                 console.error('There was a problem with the fetch operation:', error);
//                 this.setState({ loading: false, error: error.message });
//             });
//     }
//     render() {
//         const {data,loading,error}=this.state;
//         return (
//             <div>
//                 {loading && <p>Loading...</p>}
//                 {error && <p>Error: {error}</p>}
//                 {data && <p><b>Title:</b> {data.title}</p>}
//             </div>
//         );
//     }
// }
// export default DataFetcher;
// import React,{Component} from 'react';
// class FetchCancel extends Component {
//     constructor(){
//         super();
//         this.state={
//             data:null,
//             loading:true,
//         };
//         this.controller=new AbortController()
//     }
//     componentDidMount(){
//         fetch('https://jsonplaceholder.typicode.com/posts/1',{signal:this.controller.signal})
//         .then(res=>res.json())
//         .then(data=>this.setState({data,loading:false}))
//         .catch((error)=>{
//             if(error.name==='AbortError'){
//                 console.log('fetch Abort')
//             }else{
//                 console.error('Fetch:',error)
//             }
//         })
//     }
//     componentWillUnmount(){
//         this.controller.abort();
//         // alert('Api call Abort')
//         console.log('Api Call abort')
//     }
//     render(){
//            if(this.state.loading)return<p>loading...</p>
//            if(this.state.error) return<p>{this .state.error.message}</p>
//         return(
//           <div>
//             <h2>Api ComponentWillUnmount</h2>
//             <h3>Title:{this.state.data.title} </h3>
//           </div>
//         )
//     }
// }
//  export default FetchCancel;
class App extends react_1.default.Component {
    constructor() {
        this.state = {
            data: null
        };
    }
    componentDidMount() {
    }
    componentWillUnmount() {
    }
    render() {
        return ((0, jsx_runtime_1.jsx)("div", {}));
    }
}
//# sourceMappingURL=Class.js.map