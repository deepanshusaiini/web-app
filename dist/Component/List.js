"use strict";
// import React, { Component } from "react";
// class List extends Component {
//   array = ["html", "css", "js", "React"];
Object.defineProperty(exports, "__esModule", { value: true });
//   render() {
//     return (
//       <div>
//         <h3>Course List</h3>
//         <ul>
//           {this.array.map((item) => (
//             <li>{item}</li>
//           ))}
//         </ul>
//       </div>
//     );
//   }
// }
// export default List;
// import React,{Component, component}from'react';
// class List extends Component{
// constructor(){
//     super();
//     this.state={
//         input:'',
//         data:['html','css','js']}
// }
// // handleSearch=(e)=>{
// //     this.setState({input:e.target.value})
// // }
// render(){
// //    const  filterData=this.state.data.filter((item)=>
// //         item.toLowerCase().includes(this.state.input.toLowerCase())
// //           )
//     return(
//         <div>
//             <input type='text' placeholder='search item' value={this.state.input} onChange={(e)=>this.setState.input(e.target.value)}></input>
//             <ul>
//                 {filterData.map((item)=>(
//                     <li>{item}</li>
//                 ))}
//             </ul>
//         </div>
//     )
// }
// }
// export default List; 
// import React, { Component } from "react";
// class List extends Component{
//     constructor(){
//         super();
//         this.state={input:'',
//             array:[]
//         }
//     }
//     handleAdd=()=>{
//         if(this.state.input!==''){
//             let newarray=[...this.state.array]
//             newarray.push(this.state.input)
//             this.setState({array:newarray,input:''})
//         }else{
//             alert('please fill')
//         }
//     }
//     handleRemove=(value)=>{
//       let  filterList= this.state.array.filter((item)=>item!==value)
//         this.setState({array:filterList});
//     }
//     handleEdit=(value)=>{
//         this.setState({input:value})
//     }
//         handleOkay =()=>{
//         let copy=[...this.state.array]
//         copy[1]=this.state.input
//         this.setState({array:copy})
//         this.setState('')
//     }
//     render(){
//         return(
//             <div>
//             <h1>TODO LIST</h1>
//             <div>
//               <input
//                 type="text"
//                 value={this.state.input}
//                 placeholder="Add item..."
//                 onChange={(e) => this.setState({input:e.target.value})}
//                 className="screen"
//               ></input>
//               <br></br>
//             </div>
//             <div>
//               <button  onClick={this. handleAdd}> 
//                 Add
//               </button>
//               <button onClick={() =>this.handleOkay()}>
//                 Okay
//               </button>
//             </div>
//             {this.state.array.map((item) => (
//               <div className="container">
//                 <div>
//                   <h3 className="h3">{item}</h3>
//                 </div>
//                 <button className="deletebutton" onClick={() => this.handleRemove(item)}>
//                   Delete
//                 </button>
//                 <button className="editbutton" onClick={() =>this.handleEdit(item)}>
//                   Edit
//                 </button>
//               </div>
//             ))}
//           </div>
//         )
//     }
// }
// export default List;
//string and number method with functional...
// import React from "react";
// const  User=(props)=>{
//     return<h1>{props.name} is{props.age} year old..</h1>
// }
// const List=()=>{
//     return <User name='ram' age={28}/>
// }
// export default List;
// import React,{Component} from "react";
// class User extends Component{
//     render(){
//         return(
//         <h1>Hii,{this.props.name} is{this.props.age} year old.</h1>
//     )
//     }
// }
// class List extends Component{
// render() {
//     return<User name='deep' age={33}/>
// }
// }
// export default List;
//object method...
// import React,{Component} from "react";
// class User extends Component{
//     render(){
//         return<h1>Hii,{this.props.details.name} is{this.props.details.age} year old.</h1>
//     }
// }
// class List extends Component{
// render(){
//     const UserInfo={name:'ram',age:33}
//     return<User details={UserInfo} />
// }
// }
// export default List;
// Array method...
// import React,{Component} from "react";
// class User extends Component{
//     render(){
//         return(
//         <ul>
//             {this.props.names.map((i)=>(
//                 <li>{i}</li>
//             ))}
//         </ul>
//         )
//     }
// }
// class List extends Component{
// render(){
//     const users=['ram','sita','laksman'];
//     return<User names={users}/>
// }
// }
// export default List;
//# sourceMappingURL=List.js.map