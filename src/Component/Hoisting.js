// // import { useEffect } from "react";

// // function Hoisting (){
// //     useEffect(()=>{
// //      console.log('value of before declaration is ',a)
// //      var a=10;
// //      console.log('value of after declaration is ',a)

// //      sayHeloo();
// //      function sayHeloo(){
// //         console.log('hello from hoisted function')
// //      }
// //      try{
// //         console.log(b)
// //      }catch (error){
// //         console.log('Error with let hoisting',error.message)
// //      }
     
// //      let b=20;
// //      console.log('value of declaration is ',b)

// //      try{
// //         console.log(c);
// //      }catch(error){
// //         console.log('textError',error.message)
// //      }
// //      const c=50;
// //      console.log('after declaration of const c',c)

// //     },[])
// //     return( 
// // <div>

// // </div>
// //     )
// // }
// // export default Hoisting;






































//  import React, { useState } from "react";
//  function Hoisting(){
//      const [income,setIncome]=useState('')
//      const [expense,setExpense]=useState('')

//      const addIncome=()=>{
//                var newIncome=500;
//      }
//  return(
//      <div>
// addIncome();
//      </div>
//  )
//  }
//  export default Hoisting;



import { useEffect, useState } from 'react';

function Hoisting () {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('darkMode') === 'true';
    setDarkMode(savedTheme);
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  return (
    <button onClick={() => setDarkMode(prev => !prev)}>
      Toggle Theme (Current: {darkMode ? 'Dark' : 'Light'})
    </button>
  );
}
export default Hoisting;


// import React,{ useEffect, useState } from "react";
// function Hoisting(){
//    const [userName,setUserName]=useState('')
//    const [savedName,setSavedName]=useState('')

//    const handleSave=()=>{
//       localStorage.setItem('userName',userName);
//       setSavedName(userName)
//       setUserName('');
//    }
//    useEffect(()=>{
//      const storeName=localStorage.getItem('userName')
//      if(storeName){
//       setSavedName(storeName);
//      }
//    },[]);

//    // const handleClear=()=>{
//    //    localStorage.removeItem('userName');
//    //    setSavedName('')
//    // }

// return(
//    <div>
//       <h2>userdetail localstorage</h2>
//       <input 
//       type="text"
//       placeholder="Enter your name"
//       value={userName}
//       onChange={(e)=>setUserName(e.target.value)}
// ></input>

// <button onClick={handleSave}>save to lacalstorage</button>

// {savedName&&(
//    <div>
//       <h3>savedName:{savedName}</h3>
//       {/* <button onClick={handleClear}>clear Name</button> */}
//       </div>
// )}
//    </div>
// )
// }
// export default Hoisting;