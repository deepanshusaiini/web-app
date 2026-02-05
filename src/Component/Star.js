//   // RIGHT TRAINGLE

// for (let i = 1; i <= 5; i++) {
//     console.log("*".repeat(i));
//   }
//     //  INVERTED RIGHT TRAINGLE

//   let n=5
//   for(let i=n;i>=1;i--){
//     console.log('*'.repeat(i))
//   }

// let n = 5; 
//     // PYRAMID 

// let n = 5; // number of rows

// for (let i = 1; i <= 5; i++) {

//     let spaces = ' '.repeat(5 - i);
//     let stars = '*'.repeat(2 * i - 1)
//     console.log(spaces + stars)
// }

// let n = 5;
// for (let i = 5; i >= 1; i--) {
//   //PYRAMID LOWER
//   let spaces = ' '.repeat(n - i); 
//   let stars = '*'.repeat(2 * i - 1);
//   console.log(spaces + stars);
// }

//      //DIAMOND

// let n = 5;

// Upper pyramid
// for (let i = 1; i <= 4; i++) {
//     let spaces = " ".repeat(4 - i);
//     let stars = "*".repeat(2 * i - 1);
//     console.log(spaces + stars);
// }

// // Lower (inverted) pyramid

// for (let i = 4; i >= 1; i--) {
//     let spaces = " ".repeat(4 - i);
//     let stars = "*".repeat(2 * i - 1);
//     console.log(spaces + stars);
// }

// // Hollow Diamond



// // // Upper hollow pyramid


// let n = 5;

// // // // Upper hollow pyramid

// for (let i = 1; i <= n; i++) {
//     let spaces = " ".repeat(n - i);
//     if (i === 1) {
//         console.log(spaces + "*");
//     } else {
//         console.log(spaces + "*" + " ".repeat(2 * i - 3) + "*");
//     }

// }
// // Lower hollow pyramid

// for (let i = n - 1; i >= 1; i--) {
//     let spaces = " ".repeat(n - i);
//     if (i === 1) {
//         console.log(spaces + "*");
//     } else {
//         console.log(spaces + "*" + " ".repeat(2 * i - 3) + "*");
//     }
// }



// //    SQAURE STAR

//    let n = 4
//   for (let i = 1; i <= n; i++) {
//   let row = "* ".repeat(n); 
//   console.log(row);
//   }

// // HOLLOW SQAURE STAR

// let n = 4
// for (let i = 1; i <= n; i++) {
//     if (i === 1 || i === n) {
//         console.log("*".repeat(n));
//     } else {
//         console.log("*" + " ".repeat(n - 2) + "*");
//     }
// }

//   import React, { useState } from 'react';








// import { useEffect, useRef, useState } from "react"

// import { Component } from "react";
// function Practice() {
//     const [number, setNumber] = useState('');
//     const [isEven, setIsEven] = useState(null);

//     const checkEven = () => {
//         const num = parseInt(number, 10);
//         if (!isNaN(num)) {
//             setIsEven(num % 2 === 0);
//         }
//     };

//     return (
//         <div style={{ padding: '20px' }}>
//             <h2>Even Number Checker</h2>

//             <input
//                 type="number"
//                 value={number}
//                 onChange={(e) => setNumber(e.target.value)}
//                 placeholder="Enter a number"
//             />
//             <button onClick={checkEven}>Check</button>
//             {isEven !== null && (
//                 <p>{number} is {isEven ? 'Even' : 'Odd'}.</p>
//             )}

//         </div>
//     )
// }

// export default Practice;

// import { useState } from "react";
// function Practice() {
//   const [password,setPassword]=useState('')
//   const [show, setShow] = useState("");

//   return (
//     <div>
//       <input
//         // type={showpassword?'text':'password'}
//         type={show ?'text':'password'}
//         placeholder="Password..."
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//         required
//       ></input>

//       <br />
//       <br />

//       <button onClick={()=>setShow(!show)}>{show ? "Hide" : "show"}</button>

//     </div>
//   );
// }
// export default Practice;

//App.js

// App.js

//  import { useState ,useEffect} from "react"
//  function Practice(){
//   const [count ,setCount]=useState(6)

//   useEffect(()=>{
//   if(count > 100)
//  alert('count is high')
//  },[count])

// const handleIncrement=()=>{
//     setCount(count+1)
//     setCount(count+1)
//     setCount(count+1)
//     setCount(count+1)
//     setCount(count+1)
//     setCount(count+1)
//     setCount(count+1)

// }
// const handleDecrement=()=>{
//  if(count>0){
//     setCount(count-1)
//  }
// }

//  return(
//   <div>
//       count:{count}
//       <br/>
//       <button onClick={handleIncrement}>Increment</button>
//       <button onClick={handleDecrement}>Decrement</button>
//   </div>
//  )
// }
//  export default Practice;

//   import React, { useState, useEffect } from 'react';

//  const NameForm = () => {
//    const [name, setName] = useState('');
//   // Load name from localStorage on initial render

//    useEffect(() => {
//      const savedName = localStorage.getItem('userName');
//      if (savedName) {
//        setName(savedName);
//      }
//    }, []);

//    // Handle form input and store it in localStorage
//    const handleChange = (e) => {
//      const newName = e.target.value;
//      setName(newName);
//      localStorage.setItem('userName', newName); // Save to localStorage
//    };

//    return (
//      <div style={{ padding: '20px' }}>
//        <h2>Hello, {name || 'Guest'}!</h2>
//        <input
//          type="text"
//          value={name}
//          onChange={handleChange}
//          placeholder="Enter your name"
//        />
//      </div>
//    );
//  };

//  export default NameForm;

// Toggle Use

//  import React, { useState } from 'react'

//  export default function Practice() {

//    const[show,setShow]=useState(false)

//    return (
//      <div>
//        <h1>Show/Hide Toggle</h1>

//        {show ?'kr diya change':null}
//        <button onClick={()=>setShow(!show)}>Text change</button>
//      </div>
//    )
//  }

//    Tab Handler

//   import { useState } from "react"

//   export default function () {

//   const[activeTab,setActiveTab]=useState('')

//   return (
//     <div>
//       <button onClick={()=>setActiveTab(1)}>Tab 1</button>
//       <button onClick={()=>setActiveTab(2)}>Tab 2</button>
//       <button onClick={()=>setActiveTab(3)}>Tab 3</button>

//       <div>
//         {activeTab === 1 && <p>welcome Deepanshu</p>}
//         {activeTab === 2 && <p>welcome Roni</p>}
//         {activeTab === 3 && <p>welcome Saini</p>}
//       </div>

//     </div>
//   )
// }

// Length Counter App

// import { useState } from "react"

// export default function Practice() {
//   const [input,setInput]=useState('')

//   const handleKnowledge=(e)=>{
//     setInput(e)
//   }

//   return (
//     <div>
//       <input
//       type='text'
//       placeholder='Length...'
//       onChange={(e)=>handleKnowledge(e.target.value)}
//       value={input}
//       ></input>
// <br/>

//       <span>length item:{input.length}</span>
//     </div>
//   )
// }

// star Rating program

//    import React,{useState} from 'react';

//     export default function Practice() {

//     const[rating,setRating]=useState(0)
//     // const [hover,setHover]=useState()

//     // const alertBox=()=>{
//     //   const selectedValue=rating
//     //   if(selectedValue){
//     //     alert(`${selectedValue}`)
//     //   }
//     // }

//    return (
//     <div className='rating-container'>
//       <h2>Rate Us</h2>

//        <div className='stars'>
//         {[1,2,3,4,5].map((star)=>(

//           <span
//           key={star}
//           className={star<=(rating)?'star filled':'star'}
//           onClick={()=>{setRating(star)}}
//           // onMouseEnter={()=>setHover(star)}
//           // onMouseLeave={()=>setHover(0)}
//           >
//            *
//           </span>
//         ))}
//       </div>
//       <p>You Rated:{rating} star{rating>1?'s':''}</p>
//     </div>
//   )
// }

//Layout

// import React from 'react'

// export default function Practice() {
//   return (
//     <div className='container'>

//       <header className='header'>
//        AI Mode
//        All
//        Images
//        Videos
//        Shopping
//        News
//        Short video
//       </header>

//       <nav className='nav'>
//       <ul>
//       <l1>Home</l1>
//       <l1>ABOUT</l1>
//       <l1>Contact</l1>
//       <l1>Help Us</l1>
//       </ul>
//       </nav>

//        <main className='contents'>
// The standard Lorem Ipsum passage, used since the 1500s

// "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
// Section 1.10.32 of "de Finibus Bonorum et Malorum", written by Cicero in 45 BC

// "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?"
// 1914 translation by H. Rackham

// "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that are extremely painful. Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which toil and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain some advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying consequences, or one who avoids a pain that produces no resultant pleasure?"
// Section 1.10.33 of "de Finibus Bonorum et Malorum", written by Cicero in 45 BC

// "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat."
// 1914 translation by H. Rackham

// "On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized by the charms of pleasure of the moment, so blinded by desire, that they cannot foresee the pain and trouble that are bound to ensue; and equal blame belongs to those who fail in their duty through weakness of will, which is the same as saying through shrinking from toil and pain. These cases are perfectly simple and easy to distinguish. In a free hour, when our power of choice is untrammelled and when nothing prevents our being able to do what we like best, every pleasure is to be welcomed and every pain avoided. But in certain circumstances and owing to the claims of duty or the obligations of business it will frequently occur that pleasures have to be repudiated and annoyances accepted. The wise man therefore always holds in these matters to this principle of selection: he rejects pleasures to secure other greater pleasures, or else he endures pains to avoid worse pains."
// </main>
//        <aside className='aside'> ASIDE </aside>

//        <footer className='footer'>
//         <p>@ 2025 Deepanshu Layout. All Rights Reserved.</p>
//        </footer>
//     </div>
//   )
// }

//     Toggle light on off....

// import React, { useState } from 'react';

// function ToggleLight() {
//   const [isOn, setIsOn] = useState();

//   const toggleLight = () => {
//     setIsOn(prevState=>!prevState)
//   };

//   return (
//     <div style={{ textAlign: 'center', marginTop: '50px' }}>

//       <h1>The light is {isOn ? 'ON' : 'OFF'}</h1>

//       <button onClick={toggleLight} style={{margin:'10px'}}>
//         {isOn ? 'On' : 'Off'}
//       </button>

//       <div
//         style={{
//           marginTop: '30px',
//           width: '100px',
//           height: '100px',
//           margin: '0 auto',
//           borderRadius: '50%',
//           backgroundColor: isOn ? 'yellow' : 'gray'
//         }}
//       ></div>
//     </div>
//   );
// }

// export default ToggleLight;

//  Layout

// import React from 'react'

// export default function Practice() {

//   return (
//     <div className='contain'>
//       <div className='Naving'>
//         <ul>
//        <li>Navbar</li>
//        <li>Home</li>
//        <li> ABOUT</li>
//        <li>Contact</li>
//        <li>Help Us</li>
//        </ul>
//        </div>
//       {/* <div className='Navingone'>
//         <ul>
//        <li>Navbar</li>
//        <li>Home</li>
//        <li> ABOUT</li>
//        <li>Contact</li>
//        <li>Help Us</li>
//        </ul>
//       </div> */}
//       <div className='left-side'>
//         <ul>
//       <li>All</li>

//         <li>Images</li>
//         <li>Shopping</li>
//         <li>Games</li>

//        <li>Sports</li>
//        </ul>
//        </div>
//       <div className='contenting'>
//        The standard Lorem Ipsum passage, used since the 1500s

//  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
//  Section 1.10.32 of "de Finibus Bonorum et Malorum", written by Cicero in 45 BC

//  "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?"
//  1914 translation by H. Rackham

//  "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that are extremely painful. Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which toil and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain some advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying consequences, or one who avoids a pain that produces no resultant pleasure?"
//  Section 1.10.33 of "de Finibus Bonorum et Malorum", written by Cicero in 45 BC

//  "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat."
//  1914 translation by H. Rackham

//  "On the other hand, we denounce with
//       </div>
//       <div className='Right-side'>
//       SideBar
//       </div>
// <div className='foot'>
// <p>@ 2025 Deepanshu Layout. All Rights Reserved.</p>
// </div>

//     </div>
//   )
// }

//   import React from 'react';

//   export default function Practice() {
//   return (
//     <div className='cont'>
//       <button className='btn'
//       ><img src='https://static.vecteezy.com/system/resources/thumbnails/046/861/647/small_2x/google-logo-transparent-background-free-png.png'></img>Google</button>
//       <input
//       type='button'
//       style={{width:'100px',height:'20px'}}
//       placeholder='google'
//       ></input>
//     </div>
//   )
// }

// import React, { useRef } from 'react';

// function Practice() {
//   const nameRef = useRef();

//   const handleSubmit = () => {
//     alert( nameRef.current.value);
//   };

//   return (
//     <div>
//       <input type="text" ref={nameRef} />
//       <button onClick={handleSubmit}>Submit</button>
//     </div>
//   );
// }
// export default Practice;

//Two dropdown work together

// import { useState } from 'react'
// export default function Practice() {
//      const [country, setCountry] = useState('s');

//      const countries = [
//           { name: 'india', value: 'in', cities: ['delhi', 'mumbai'] },
//           { name: 'pakistan', value: 'pk', cities: ['lahore', 'karachi'] },
//           { name: 'bangladesh', value: 'bn', cities: ['dhaka', 'lanka'] }
//      ]

//      return (
//           <div>
//                 <select value={country}
//                     onChange={(e) => {
//                          const selectedIndex=e.target.value
//                          // const selectedCountry=countries[selectedIndex]
//                          setCountry(selectedIndex)
//                     }}
//                >
//                     {countries.map((item, index) => (
//                          <option key={index} value={index}>{item.name}</option>
//                     ))}
//                </select>

//                {/* <select value={country.cities}
//                // onChange={(e) => {
//                //      const selectedValue=e.target.value
//                //      setCountry(selectedValue)
//                // }}
//                >
//                     {country.cities.map((item, index) => (
//                          <option key={index} value={index}>{item}</option>
//                     ))}
//                </select> */}
//           </div>
//      )
// }

//   Delete button functionality

// import React, { useState } from 'react'

// export default function Practice() {
//      const array = ['delhi', 'mumbai', 'chennai']
//      const [aryCopy, setAryCopy] = useState(array)
//      const [remember, setRemember] = useState(false)
//      const [currentInx, setCurrentInx] = useState()

//      const handleDelete = (value, item) => {
//           console.log(value)
//           // const newCopy=[...array]
//           const filteredList = aryCopy.filter(item => item !== value)
//           console.log('list is', filteredList)
//           setAryCopy(filteredList)
//      }

//      const handleEdit = (e, index) => {
//           // const value = e.target.checked;
//           // console.log('i is', value)
//           setRemember(true)
//           setCurrentInx(index)
//      }

//      // }

//      return (
//           <div className='App'>
//                <ul style={{ padding: '20px' }}>
//                     {aryCopy.map((item, index) => (
//                          <li>
//                               <input type='checkbox'onChange={(e) => handleEdit(!e.target.value,index)}
//                               // checked={remember}

//                               ></input>
//                               {item}
//                               {remember && currentInx == index && (<button onClick={() => handleDelete(item)}>Delete</button>)}
//                          </li>
//                     ))}
//                </ul>

//           </div>
//      )
//   }

// import React, { useState } from 'react'

// export default function Practice() {
//      const options = ['cricket', 'footBall', 'Hockey']
//      const days = ['weekDay', 'Weekend']
//       const [selectGame,setSelectGame]=useState()
//       const [day,setDay]=useState()

//      return (
//           <div style={{ textAlign: 'center' }}>
//                <h1>which Game</h1>
//                <br />
//                {options.map((game,index) => (
//                     <li key={index}>
//                          <input
//                          type='radio'
//                          name='game'
//                          checked={selectGame === game}
//                          onChange={(e)=>setSelectGame(e.target.value)}
//                          value={game}
//                          ></input>
//                          {game}
//                     </li>
//                ))}
//                <br />
//                <h1>Which Days..</h1>

//                <br />
//                <br />
//                {days.map((d,index) => (
//                     <li key={index}>
//                          <input
//                          type='radio'
//                          name='game'
//                          value={d}
//                          checked={day === d}
//                          onChange={(e)=>setDay(e.target.value)}
//                          ></input>
//                          {d}
//                     </li>
//                ))}
//                <br/>

//                <h1>{selectGame} will be play at { day}</h1>
//           </div>
//      )
// }

// //

// import React from 'react'

// export default function Practice() {
//   const str='saini';

//   const handleAdd=(data)=>{
//     const newStr =[...str];
//     data(newStr)
//   }
//   return (
//     <div>
//        <button onClick={(data)=>handleAdd(data)}>Add</button>
//     </div>
//   )
// }

// import React from 'react'

// export default function Practice() {
//   const ary=[{name:'saini',age:28}]
//   return (
//     <div>
//       {ary.map(({name,age})=>(
//  <li>{name} - {age}</li>
//   ))}
//     </div>
//   )
// }

// import { useEffect, useState } from "react";
// export default function Practice() {
//    const [milega, setMilega] = useState([])
//    const [milne, setMilne] = useState([])

//    useEffect(() => {
//       fetch('https://jsonplaceholder.typicode.com/users')
//          .then(response => response.json())
//          .then(data => {
//             setMilega(data)
//          })

//    }, [])
//    useEffect(() => {
//       if (milega>0&&milne.length===0) {
//          fetch('https://jsonplaceholder.typicode.com/comments')
//             .then(res => res.json())
//             .then(result => {
//                setMilne(result)
//             })
//       }[])
// }

// return (
//    <div>

//       {milega.map((user) => (
//          <li>{user.id}-{user.name}</li>
//       ))}

//       {milne.map((comment) => (
//          <li>{comment.name}</li>
//       ))}

//    </div>
// )
// }

// import React, { useState } from 'react'

// function Practice (){
//   const [count,setCount]=useState(0)

//   const increment=()=>{
//     setCount(count+1)
//   }

//   const decrement=()=>{
//     if(count>0){
//     setCount(count-1)
//     }
//   }

// return(
//   <div>
//    <button onClick={increment}>Increment</button>
//    <button onClick={decrement}>Decrement</button>

//    value:{count}
//   </div>
// )
// }
// export default Practice

// import react from "react";
// function Practice(){

// const [number,setNumber]=useState()
// const[even,setEven]=useState()

//   return(
//     <div>
//        <input
//        onChange={setNumber(e.target.value)}></input>
//        value={number}

//     </div>
//   )
// }
// export default Practice;

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate, useNavigation } from "react-router-dom";
// export default function Practice() {

//   const data = [3, 30, 14, 11];
//   const names = ['shivam', 'deepak', 'anshul']
//   // const newFilter = data.filter((num) => num % !2 == 0);
//   const dadds = data.filter((num) => num % 2); // jo bhag nhi hote //3,11
//   const ewewew = data.filter((num) => num % 2 == 0); // jo bhag  hote hai 30,14
//   const dataaa = names.filter((name) => name != 'anshul');
//   console.log(dataaa)
//   return (
//     <div>
//       {/* <h2>{x}</h2> */}
//       {/* <h2>{newFilter}</h2> */}
//     </div>
//   );
// }

// export default function Practice() {
// const navigate = useNavigate();

// useEffect(() => {
//   alert("name");

//   return () => {
//     alert(
//       "Component will unmount or effect is cleaning up. Count at cleanup:"
//     );
//   };

// }, []);

// return <button onClick={() => navigate('/Class')}>Navigate  </button>;
// }

//  RUNS ON EVERY RENDER

// import React, { useEffect, useState } from "react";

// export default function Practice() {
//   useEffect(() => {
//     console.log("useEffect called!");
//   });

//   return (
//     <h3>HELLO</h3>
//   );
// }

//  RUN ONLY ONCE(ON MOUNT)

// import React, { useEffect } from "react";

// export default function Practice() {
//   useEffect(() => {
//     console.log("Component Mounted!");
//   }, []);

//   return <h3>Hello World</h3>;
// }

//   RUN WHEN UPDATE A VALUE

// import React, { useEffect, useState } from "react";

// export default function Practice() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     console.log(`Count changed to: ${count}`);
//   }, [count]);

//   return (
//     <div>
//       <h3>Count: {count}</h3>
//       <button onClick={() => setCount(count + 1)}>Increase</button>
//     </div>
//   );
// }

// CLEAN FUNCTION (UNMOUNT)

// import React, { useEffect } from "react";

// export default function Practice() {
//   useEffect(() => {
//     setInterval(() => {
//       console.log("Timer running...");
//     }, 1000);

//     // cleanup
//     return () => {
//       clearInterval();
//       console.log("Timer cleared!");
//     };

//   }, []);

//   return <h3>Check the console!</h3>;
// }

//  TODAY PRACTICE
//PROPS

// import React from "react";
// function Practice() {
//     return (
//         <div>
//             <Greet name='roni' />
//             <Greet age='22' />
//         </div>

//     )
// }

// function Greet({ name, age }) {
//     return (

//         < div >
//             <h3>
//                 {name}
//                 {age}
//             </h3>
//         </div >

//     )

// }

// export default Practice;

//CLOSURE

// function Animal() {
//   var name = 'genii'

//   function Dog() {
//      return console.log(name)

//   }
//   Dog();
// }

// const result = Animal()
// result()

// export default Animal;

//PROMISE

// import React from "react";
// function Practice() {
//     let result = new Promise((resolve, reject) => {
//         if (!resolve) {
//             console.log('success')
//         } else {
//             reject('error hai')
//         }
//     })
//     .then(res => console.log(res))
//     .catch(error => console.log(error))
// }
// export default Practice;

//CALLBACK

// function Practice(name, callback) {
//   console.log('Hii', name)
//   callback()
// }

// function Result() {
//   console.log('u are pass')
// }

// Practice('Deepanshu', Result)

// REACT PROPS CALLBACK

// function Parent() {

//     const handleClick = () => {
//         console.log("Button clicked in child");
//     };

//     return <Child onPress={handleClick} />;
// }

// function Child({ onPress }) {
//     return <button onClick={onPress}>Click Me</button>;
// }

// export default Parent;

//OBJECT DESTRUCTURING
//JS

// const Person = {
//     name: 'roni',
//     age: 22
// }

// const { name, age } = Person
// console.log(name, age)

// REACT

//Destructuring props in a functional component

// import React from "react";
// function User({ name, age }) {
//     return (
//         <div>
//             <h2>{name}</h2>
//             <p>{age}</p>
//         </div>
//     );
// }
// <User name='roni' age={22} />
// export default User;

//Destructuring inside the component body

// import ReactDOM from "react-dom/client"
// function User(props) {
//     const { name, age } = props

//     return (
//         <div>
//             <h2>{name}</h2>
//             <h3>{age}</h3>
//         </div>
//     )
// }
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(<User name="Roni" age={22} city="Delhi" />);

// export default User;

//ASYNC/AWAIT

// function Practice() {
//     const [data, setData] = useState([])
//     const [error, setError] = useState()

//     const response = async () => {
//         try {
//             const result = await fetch('https://jsonplaceholder.typicode.com/users')
//             console.log(result)
//             const users = await result.json()
//             console.log(users)
//             setData(users)
//         } catch (error) {
//             setError(error)
//         }

//     }

//     response()

//     return (
//         <div>
//             {data.map((response) => (
//                 <li>{response.name}</li>
//             ))}
//         </div>
//     )
// }
// export default Practice;

//CLASS

// class Practice {
//   constructor(name, age) {
//     this.name = name
//     this.age = age
//   }

//   method() {
//     console.log(`${this.name} is ${this.age} Years Old`)
//   }

// }

// const data = new Practice('roni', 22)
// data.method()

// export default Practice;

//SHALLOW COPY

// function Practice() {
//     const object = {
//         name: 'roni',
//         age: 33
//     }
//     const data = { ...object }
//     console.log(data)
// }
// export default Practice;

//shouldComponentUpdate

// import React, { Component } from "react";

// class Practice extends Component {
//     constructor() {
//         super();
//         this.state = { count: 0 };
//     }

//     shouldComponentUpdate(nextProps, nextState) {
//         console.log("Old Count:", this.state.count);
//         console.log("New Count:", nextState.count);

//         // Only re-render if count changes
//         if (this.state.count !== nextState.count) {
//             return true; // re-render
//         }
//         else {
//             return false; // skip render
//         }
//     }

//     increaseCount = () => {
//         this.setState({ count: this.state.count + 1 });
//     };

//     render() {
//         console.log("Render called");
//         return (
//             <div>
//                 <h1>Count: {this.state.count}</h1>
//                 <button onClick={this.increaseCount}>Increase</button>
//             </div>
//         );
//     }
// }

// export default Practice;

// WIDTH DIV AND SPAN HOW'S WORK

// import React from 'react'

// export default function Practice() {
//     return (
//         <div>
//             <button style={{ width: '500px' }}>ADD</button>
//             <span>  <button style={{ width: '500px' }}>ADD</button></span>
//         </div>

//     )
// }

// HIGHER ORDER FUNCTIONS

// function greet(name) {
//     return function (msg) {
//         console.log(`${name},${msg}`);
//     }
// }

// const result = greet('deepanshu')
// result('u are genious')

// import React from "react";
// class Practice extends React.Component {
//     constructor() {
//         super();
//         this.state = {
//             name: 'roni'
//         }
//     }

//     componentDidMount() {
//         console.log('Mounting...')
//     }

//     render() {
//         return (
//             <div>
//                 <h1>{this.state.name}</h1>
//             </div>
//         )
//     }
// }
// export default Practice;

// function App() {
//     const loadData = (callback) => {
//         console.log("Loading data...");

//         setTimeout(() => {
//             console.log("Data loaded!");
//             callback(); // call the callback function
//         }, 2000);
//     };

//     const showMessage = () => {
//         alert("Data has been successfully loaded!");
//     };

//     return (
//         <div>
//             <button onClick={() => loadData(showMessage)}>Load Data</button>
//         </div>
//     );
// }



