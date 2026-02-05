// import React from "react";
// function Prc() {
//   const aryOfObject = [
//     { id: 1, name: "deepanshu", class: "bca", age: 22, gender: "male" },
//     { id: 2, name: "Rithik", class: "b.a", age: 20, gender: "male" },
//     { id: 3, name: "Akshay", class: "b.com", age: 20, gender: "male" },
//     { id: 4, name: "Aryan", class: "mca", age: 29, gender: "male" },
//     { id: 5, name: "sunil", class: "m.b.a", age: 28, gender: "male" },
//     { id: 6, name: "Pradeep", class: "m.com", age: 28, gender: "male" },
//     { id: 7, name: "himanshu", class: "m.a", age: 21, gender: "male" },
//     { id: 8, name: "utkarsh", class: "b.e.d", age: 22, gender: "male" },
//     { id: 9, name: "Antriksh", class: "b.sc", age: 18, gender: "male" },
//     { id: 10, name: "aryan", class: "mca", age: 29, gender: "male" },
//     { id: 11, name: "mahendra", class: "m.b.a", age: 28, gender: "male" },
//     { id: 12, name: "virat", class: "m.com", age: 28, gender: "male" },
//     { id: 13, name: "Rohit", class: "m.a", age: 21, gender: "male" },
//     { id: 14, name: "m.s", class: "b.e.d", age: 22, gender: "male" },
//     { id: 15, name: "mahi", class: "b.sc", age: 18, gender: "male" },
//     { id: 16, name: "Anjali", class: "m.sc", age: 22, gender: "female" },
//     { id: 17, name: "sara", class: "m.sc", age: 22, gender: "female" },
//   ];


// import React, { useCallback } from "react"

//   const handleAlert=(item)=>{
//     alert(item.id.name)
//   }

//   return   aryOfObject.map((item)=>(
//       <button onClick={()=>handleAlert(item)}>
//     <ul>
//       <li>{item.id}</li>
//       <li>{item.name}</li>
//       <li>{item.class}</li>
//       <li>{item.age}</li>
//       <li>{item.gender}</li>
//     </ul>
//     </button>
//   ))

// }

// export default Prc;

//PURE COMPONENT

// import React, { PureComponent } from "react";

// class Prc extends PureComponent {
//     state = {
//         count: 0,
//     };

//     increment = () => {
//         this.setState({ count: this.state.count + 1 });
//     };

//     render() {
//         console.log("Rendered!");
//         return (
//             <div>
//                 <h2>Count: {this.state.count}</h2>
//                 <button onClick={this.increment}>+</button>
//             </div>
//         );
//     }
// }

// export default Prc;

//PROP DRILLING

// import React from 'react'
// import { data } from 'react-router-dom'
// function Prc() {
//     return (
//         <div>
//             <Child data='deepanshu' />
//             <MiniChild data='saini' />
//         </div>
//     )
// }
// export default Prc;


// function Child({data }) {
//     console.log(data)
//     return (
//         <div>
//             {data}
//         </div>
//     )
// }

// function MiniChild({ data }) {
//     console.log(data)
//     return (
//         <div>
//             {data}
//         </div>
//     )
// }


//CHILD TO PARENT

// function Prc() {
//     const handleClick = (data) => {
//         console.log("Received from child:", data);
//     };

//     return <Child sendData={handleClick} />;
// }
// function Child({ sendData }) {
//     return (
//         <button onClick={() => sendData("Hello Parent!")}>
//             Send Data to Parent
//         </button>
//     );
// }

// export default Prc;


//callback hell solution with promises

// function task1() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("Task 1");
//             resolve();
//         }, 1000);
//     });
// }

// function task2() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("Task 2");
//             resolve();
//         }, 1000);
//     });
// }

// function task3() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("Task 3");
//             resolve();
//         }, 1000);
//     });
// }

// task1()
//     .then(task2)
//     .then(task3)
//     .catch((err) => console.log(err));


// USECONTEXT

// import React from "react";
// import { useContext } from "react";
// const UserContext = React.createContext();

// function Prc() {
//     return (

//         <UserContext.Provider value={"Rony"}>
//             <Child />
//             <GrandChild />
//             <MiniChild />
//         </UserContext.Provider>

//     );
// }

// function Child() {
//     const value = useContext(UserContext);
//     return <h1>Hello {value}</h1>;
// }

// function GrandChild() {
//     const user = useContext(UserContext);
//     return <h1>Hii {user}</h1>;
// }


// function MiniChild() {
//     const user = useContext(UserContext);
//     return <h1>wtsup {user}</h1>;
// }

// export default Prc;


// USE REDUCER

// import React, { useReducer } from "react";

// function reducer(state, action) {
//     switch (action.type) {
//         case "INCREMENT":
//             return { count: state.count + 1 };
//         case "DECREMENT":
//             return { count: state.count - 1 };
//         case "RESET":
//             return { count: 0 };
//         default:
//             return state;
//     }
// }

// function Counter() {
//     const [state, dispatch] = useReducer(reducer, { count: 0 });

//     return (
//         <div>
//             <h1>Count: {state.count}</h1>

//             <button onClick={() => dispatch({ type: "INCREMENT" })}>
//                 Add
//             </button>

//             <button onClick={() => dispatch({ type: "DECREMENT" })}>
//                 Subtract
//             </button>

//             <button onClick={() => dispatch({ type: "RESET" })}>
//                 Reset
//             </button>
//         </div>
//     );
// }

// export default Counter;

// REACT HOOK FORM

// src/App.js

// import React from 'react';
// import { useForm } from 'react-hook-form';

// function Prc() {
//     // Setting up react-hook-form
//     const { register, handleSubmit, formState: { errors } } = useForm();

//     // Form submission handler
//     const onSubmit = (data) => {
//         alert(`Form submitted with data: ${JSON.stringify(data)}`);

//     }
//     return (
//         <div className="container">
//             <div className="header">GeeksforGeeks</div>
//             <form onSubmit={handleSubmit(onSubmit)}>
//                 <input
//                     {...register('firstName', { required: true })}
//                     placeholder="First Name"
//                 />
//                 {errors.firstName && <span>This field is required</span>}
//                 <br /><br />
//                 <input
//                     {...register('lastName', { required: true })}
//                     placeholder="Last Name"
//                 />
//                 {errors.lastName && <span>This field is required</span>}
//                 <br /><br />
//                 <select {...register('gender')}>
//                     <option value="male">Male</option>
//                     <option value="female">Female</option>
//                 </select>
//                 <br /><br />
//                 <button type="submit">Submit</button>
//             </form>
//         </div>
//     );
// }

// export default Prc;

// import { useForm, register } from "react-hook-form";
// import { data } from "react-router-dom";

// function Prc() {

//     const {
//         register,
//         handleSubmit,
//         formState: { errors },
//     } = useForm()

//     const onSubmit = (data) => {
//         console.log(data)
//     }


//     return (
//         <form onSubmit={handleSubmit(onSubmit)}>
//             <div>
//                 <input
//                     {...register('Name', { required: 'Name is required' })}
//                     placeholder="Enter Name"
//                 >
//                 </input>
//                 <br />
//                 <br />

//                 <input
//                     {...register("email", { required: true })}
//                     placeholder="Enter Email"
//                 >
//                 </input>
//                 <br />
//                 <br />

//                 <input
//                     {...register('Phone', { required:'true',pattern: { value: /^[0-9]+$/, message: "Only numbers" }, minLength: { value: 10 } })}
//                     placeholder='Enter Phone Number'
//                 >
//                 </input>
//                 <br />
//                 <button type="submit">Submit</button>
//             </div>
//         </form>
//     );
// }

// export default Prc;

// import { useForm } from "react-hook-form";

// function Prc() {
//     const {
//         register,
//         handleSubmit,
//         formState: { errors }
//     } = useForm();

//     const onSubmit = (data) => {
//         console.log(data);
//     };

//     return (
//         <form onSubmit={handleSubmit(onSubmit)}>

//             <input
//                 {...register("email", {
//                     required: "Email is required",
//                     // pattern: {
//                     //     value: /^\S+@\S+$/i,
//                     //     message: "Invalid email"
//                     // },
//                     pattern: { value: /^[0-9]+$/, message: "Only numbers" }
//                 })}

//                 placeholder="Email"
//             />
//             {errors.email && <p>{errors.email.message}</p>}

//             {/* <input
//                 {...register("number", {
//                     required: "Number is required",
//                     pattern: { value: /^[0-9]+$/, message: "Only numbers" },
//                     minLength: { value: 10 }

//                 })}

//                 placeholder="Mobile Number"
//             /> */}

//             <input
//                 type="password"
//                 {...register("password", {
//                     required: "Password required", minLength: {
//                         value: 6,
//                         message: "Min 6 characters"
//                     },
//                     maxLength: {
//                         value: 10, message: 'its enough'
//                     }


//                 })}
//                 placeholder="Password"
//             />
//             {errors.password && <p>{errors.password.message}</p>}

//             <button type="submit">Login</button>
//         </form>
//     );
// }

// export default Prc;
//1
// Create a simple React functional component called Counter that:

// Displays a number starting from 0

// Has a + button to increment

// Has a – button to decrement

// Uses React hooks only

//2

// Renders an array of users: ["Amit", "Ravi", "Neha"]

// Displays them in a list

// Each item must have a unique key

// Add a button “Add User” that adds "New User" to the list

//3
// Create a simple form with:

// One input field

// One submit button

// On submit → show input value below the form

// Clear input after submit

//4
// Create a React component that does the following:

// Renders a button: “Toggle Theme”

// Clicking the button toggles between Light and Dark

// Show text:

// Current Theme: Light

// Current Theme: Dark

// Background color should change:

// Light → white

// Dark → black

//5
// Create a React component that does the following:

// Render an input box

// Render a button “Add”

// When user types text and clicks Add:

// The text should be added to a list

// Show the list below

// Clear the input after adding
//6

// Create a React component that:

// Fetches users from
// https://jsonplaceholder.typicode.com/users

// Shows Loading... while fetching

// Displays user names in a list

//7 
//  Create a React component that:

// Has a button “Show / Hide Text”

// On click, toggle text visibility

// Text: “Hello React”


//8

// Create a React component that:

// Has an input field

// Shows a character count below the input

// Maximum allowed characters = 10

// If characters exceed 10:

// Do NOT update input

// Show message: “Limit reached”


//9
//    Create a React component that:

//    Displays a list of numbers: 1, 2, 3, 4, 5

//    Has a button “Remove Even Numbers”

//    On button click:

//    Remove all even numbers from the list

//    Update UI correctly

//10

// Create a React component that:

// Has a button “Increment”

// Clicking the button increases count by 1

// But after 5, the count should NOT increase

// Instead, show message: “Max limit reached”

//11

// Create a React component that:

// Has an input box

// User can type any text

// Show the text after 500ms delay

// If user types again before 500ms, previous update should be cancelled

// 👉 This is basically debouncing in React.


//12

//Create a React component that:

// Has two buttons

// ➕ Increment

// ➖ Decrement

// Count starts from 0

// Decrement should NOT go below 0

// Disable the Decrement button when count is 0

// Disable the Increment button when count reaches 10

//13

// Create a React component that:

// Has an input box

// Displays a list of names:

// ["Amit", "Ravi", "Neha", "Suman", "Deepanshu"]


// As the user types in the input:

// Filter the list in real time

// Show only names that include the typed text

// Search should be:

// Case-insensitive

// If no result found:

// Show "No user found"

//14
// Create a React component that:

// Has a button “Fetch Post”

// On click, fetch a post from
// https://jsonplaceholder.typicode.com/posts/1

// Display title and body

// Disable button while loading

// Explain and show with code:

//15

// What is useCallback?

// Why do we use it?

// Show a small example where it prevents unnecessary re-render.


//16
// Has an input field

// Has an “Add” button

// User can add text items to a list

// Do NOT allow duplicate items (case-insensitive)

// If duplicate is entered:

// Show message “Item already exists”

// If added successfully:

// Clear input

// Clear error message


// import { useState } from 'react'
// export default function () {

//     const [input, setInput] = useState('')
//     const [list, setList] = useState([])
//     const [message, setMessage] = useState('')

//     const handleAdd = () => {
//         if (input.trim()) return;


//         const isDuplicate = list.some(item => item.toLowerCase() === input.toLowerCase())

//         if (isDuplicate) {
//             setMessage("Item already exists");
//             return;
//         }

//         setList(prev => [...prev, input]);
//         setInput("");
//         setMessage("");
//     };

//     return (
//         <div>
//             <input
//                 type='text'
//                 placeholder="Name"
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//             >
//             </input>

//             <button onClick={handleAdd}>Add</button>

//             {list.map((item, index) => (
//                 <li key={index}>{item}</li>
//             ))}

//             {message && <p>{message}</p>}

//         </div>
//     )
// }


// import React, { useState, useCallback } from "react";

// function Parent() {
//     const [count, setCount] = useState(0);

//     const handleClick = useCallback(() => {
//         console.log("Clicked");
//     }, []);

//     return (
//         <>
//             <p>Count: {count}</p>
//             <button onClick={() => setCount(count + 1)}>+</button>
//             <Child onClick={handleClick} />
//         </>
//     );
// }

// export default Parent;

// const Child = React.memo(({ onClick }) => {
//     console.log("Child rendered");
//     return <button onClick={onClick}>Click Child</button>;
// });

// import React, { useEffect, useState } from "react";


// export default function Prc() {
//     const [userData, setUserData] = useState(null);

//     useEffect(() => {
//         const storedData = localStorage.getItem("userData");

//         if (storedData) {
//             setUserData(JSON.parse(storedData));
//         }
//     }, []);



//     if (!userData) {
//         return <h2>No Data Found</h2>;
//     }

//     return (
//         <div>
//             <h2>Form Submitted Successfully 🎉</h2>

//             <p><b>Name:</b> {userData.name}</p>
//             <p><b>Email:</b> {userData.email}</p>
//             <p><b>Password:</b> {userData.password}</p>
//         </div>
//     );
// }


const handleAlert = () => {
    alert(' its prc')
}