//class base component

// import React, { Component, useState } from "react";

// interface AppProps {
//   //code related to your props goes here
//   dataArray: object;
// }

// interface AppState {
//   name: string;
//   age: string;
// }
// class Test extends React.Component<AppProps, AppState> {
//   constructor(props: any) {
//     super(props);
//     this.state = {
//       name: "",
//       age: "",
//     };
//   }

//   handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     this.setState({ name: e.target.value });
//   };

//   handleChangeAge = (e: React.ChangeEvent<HTMLInputElement>) => {
//     this.setState({ age: e.target.value });
//   };

//   handleClick = () => {
//     alert("You entered: " + this.state.name);
//   };

//   render() {
//     return (
//       <div>
//         <input
//           id="nameInput"
//           placeholder="Enter Your Name"
//           type="text"
//           value={this.state.name}
//           onChange={this.handleChange}
//           style={{
//             width: "500px",
//             marginLeft: "380px",
//             marginTop: "100px",
//             borderRadius: "50px",
//           }}
//           required
//         ></input>

//         <input
//           placeholder="Enter Your Age"
//           type="text"
//           value={this.state.age}
//           onChange={this.handleChangeAge}
//           style={{
//             width: "500px",
//             marginLeft: "380px",
//             marginTop: "30px",
//             borderRadius: "50px",
//           }}
//         ></input>

//         <div>
//           <button
//             onClick={() => this.handleClick()}
//             style={{
//               marginLeft: "490px",
//               marginTop: "50px",
//               // marginBottom: "20px",
//               color: "white",
//               backgroundColor: "blue",
//               borderRadius: "50px",
//               width: "300px",
//               height: "30px",
//               border: "none",
//             }}
//           >
//             Submit
//           </button>
//         </div>
//       </div>
//     );
//   }
// }
// export default Test;

//functional base component

// interface UserProps {
//   data: object; // props ka type
// }

// const MyJourney: React.FC<UserProps> = () => {
//   const [name, setName] = useState<string>("");
//   const [age, setAge] = useState("");

//   const handleChangeName = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setName(e.target.value);
//   };

//   const handleChangeAge = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setAge(e.target.value);
//   };

//   const handleClick = () => {
//     alert(name + age);
//   };

//   return (
//     <div>
//       <input
//         type="text"
//         placeholder="Enter Your Name"
//         value={name}
//         onChange={handleChangeName}
//         style={{
//           width: "500px",
//           marginLeft: "380px",
//           marginTop: "100px",
//           borderRadius: "50px",
//         }}
//       ></input>

//       <input
//         type="text"
//         placeholder="Enter Your Age"
//         value={age}
//         onChange={handleChangeAge}
//         style={{
//           width: "500px",
//           marginLeft: "380px",
//           marginTop: "30px",
//           borderRadius: "50px",
//         }}
//       ></input>
//       <div>
//         <button
//           onClick={() => handleClick()}
//           style={{
//             marginLeft: "490px",
//             marginTop: "50px",
//             // marginBottom: "20px",
//             color: "white",
//             backgroundColor: "blue",
//             borderRadius: "50px",
//             width: "300px",
//             height: "30px",
//             border: "none",
//           }}
//         >
//           Submit
//         </button>
//       </div>
//     </div>
//   );
// };

// export default MyJourney;

// interface MyComponentProps {
//   name: string;
//   age: number;
// }

// const MyComponent: FC<MyComponentProps> = ({ name, age }) => {
//   return (
//     <div>
//       <p>Name: {name}</p>
//       <p>Age: {age}</p>
//     </div>
//   );
// };
