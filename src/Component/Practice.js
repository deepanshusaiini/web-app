

// export default App;








// import React, { useState } from "react";

// function Practice() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <h2>Count: {count}</h2>

//       <button onClick={() => setCount(count + 1)}>+</button>
//       <button onClick={() => setCount(count - 1)}>-</button>
//     </div>
//   );
// }

// export default Practice;

// import React, { useState } from "react";

// function Practice() {
//   const [users, setUsers] = useState(["Amit", "Ravi", "Neha"]);

//   const addUser = () => {
//     setUsers([...users, "New User"]);
//   };

//   return (
//     <div>
//       <ul>
//         {users.map((user, index) => (
//           <li key={index}>{user}</li>
//         ))}
//       </ul>

//       <button onClick={addUser}>Add User</button>
//     </div>
//   );
// }

// export default Practice;

// import { useState } from 'react'

// export default function Practice() {
//     const [input, setInput] = useState('')
//     const [show, setShow] = useState(false)

//     const handleSubmit = (e) => {
//         e.preventDefault()
//         setShow(true)
//         setInput(input)
//     }

//     return (
//         <div>
//             <form onSubmit={handleSubmit}>
//                 <input
//                     type='text'
//                     placeholder='Name'
//                     value={input}
//                     onChange={(e) => setInput(e.target.value)}
//                 >
//                 </input>
//                 <button onClick={handleSubmit}>Submit</button>
//                 {show && <p>value:{input}</p>}
//                 {show && <p>length:{input.length}</p>}
//             </form>
//         </div>
//     )
// }

// import React, { useState } from "react";

// function Practice() {
//     const [theme, setTheme] = useState("light");

//     const toggleTheme = () => {
//         setTheme(theme === "light" ? "dark" : "light");
//     };

//     const styles = {
//         backgroundColor: theme === "light" ? "white" : "black",
//         color: theme === "light" ? "black" : "white",
//         minHeight: "100vh",
//     };

//     return (
//         <div style={styles}>
//             <button onClick={toggleTheme}>Toggle Theme</button>
//             <h2>Current Theme: {theme === "light" ? "Light" : "Dark"}</h2>
//         </div>
//     );
// }

// export default Practice;

// import { useState } from 'react'

// export default function () {

//     const [input, setInput] = useState('')
//     const [list, setList] = useState([])

//     const handleAdd = () => {
//         setList([...list, input])
//         setInput('')

//     }

//     return (
//         <div>
//             <input
//                 type='text'
//                 placeholder='Name'
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//             ></input>

//             <button onClick={handleAdd}>Add</button>

//             {list.map((item, index) => (
//                 <li key={index}>{item}</li>
//             ))}

//         </div>
//     )
// }

// import axios from "axios";
// import { useState } from 'react'

// export default function Practice() {
//     const [list, setList] = useState([])
//     const [loading, setLoading] = useState(true)
//     useEffect(() => {
//         fetch('https://jsonplaceholder.typicode.com/users')
//             .then(res => res.json())
//             .then(data => {
//                 setList(data)
//                 setLoading(false)
//             })
//     }, [])

//     // axios.get('https://jsonplaceholder.typicode.com/users')
//     //     .then((response) => {
//     //         setList(response.data)
//     //     })

//     // useEffect(() => {
//     //     async function getUsers() {
//     //         const res = await fetch('https://jsonplaceholder.typicode.com/users')
//     //         const data = await res.json()
//     //         setList(data)
//     //     }
//     //     getUsers()
//     // }, [])

//     return (
//         <div>
//             {loading ? (<p>loading...</p>) : (
//                 <ul>
//                     {list.map((item) => (
//                         <li>{item.name}</li>
//                     ))}
//                 </ul>
//             )}
//         </div>
//     )
// }

// import { useState } from 'react'

// export default function () {
//     const [input, setInput] = useState('')
//     const [show, setShow] = useState(false)

//     const handleChange = () => {
//         setShow(!show)
//     }

//     return (
//         <div>
//             <input
//                 type={show ? 'text' : 'password'}
//                 placeholder="password"
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//             >
//             </input>

//             <button onClick={handleChange}>{show ? 'hide' : 'show'}</button>
//         </div>
//     )
// }

// import { useState } from 'react';

// export default function () {
//     const [input, setInput] = useState('')
//     const [list, setList] = useState(['papa', 'mummy', 'shivam', 'roni', 'anshul'])

//     const filteredList = list.filter((item) => (
//         item.toLowerCase().includes(input.toLowerCase())
//     ))

//     return (
//         <div>
//             <input
//                 type='text'
//                 placeholder='name'
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//             >
//             </input>

//             {filteredList.length > 0 ? (
//                 <ul>
//                     {filteredList.map((item, index) => (
//                         <li key={index}>{item}</li>
//                     ))}
//                 </ul>
//             ) : (
//                 <p>No user found</p>
//             )}
//         </div>
//     )
// }

// import { useState } from 'react'

// export default function Practice() {
//     const [list, setList] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9])

//     const handleEven = () => {
//         const filteredList = list.filter((item) => (item % 2 !== 0))
//         setList(filteredList)
//     }

//     const handleOdd = () => {
//         const filteredList = list.filter((item) => item % 2 == 0)
//         setList(filteredList)
//     }
//     return (
//         <div>
//             {list.map((item) => (
//                 <li>{item}</li>
//             ))}
//             <button onClick={handleEven}>Remove Even</button>
//             <button onClick={handleOdd}>Remove odd</button>
//         </div>
//     )
// }

// import React, { useState } from 'react';
// export default function () {
//     const [input, setInput] = useState('')
//     const [list, setList] = useState([])
//     const [error, setError] = useState('')

//     const handleAdd = () => {

//         const Duplicate = list.some((item) => item.toLowerCase() === input.toLowerCase());
//         console.log(Duplicate)


//         if (Duplicate) {
//             setError("Item already exists");
//             return;
//         }
//         setList([...list, input])
//         setInput('')
//         setError('')
//     }

//     return (
//         <div>
//             <input
//                 type='text'
//                 placeholder='Name'
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//             >
//             </input>

//             <button onClick={handleAdd}>Add</button>

//             {list.map((item) => (
//                 <li>{item}</li>
//             ))}
//             {error && <p>{error}</p>}
//         </div>
//     )
// }

// 
// find the largest number among the three numbers in js  1
// let a = 10;
// let b = 25;
// let c = 15;

// let largest = Math.max(a, b, c);
// console.log(largest); // 25

//if-else operator

// let x = 10;
// let y = 25;
// let z = 15;

// if (x >= y && x >= z) {
//     console.log(x);
// } else if (y >= x && y >= z) {
//     console.log(y);
// } else {
//     console.log(z);
// }

// write a program to check whether a number is prime or not  2

// let num = 30;
// let Prime = true;

// if (num <= 1) {
//     Prime = false;

// } else {
//     for (let i = 2; i < num; i++) {
//         if (num % i == 0) {
//             Prime = false;
//             break;
//         }
//         Prime = true
//     }

// }

// if (Prime) {
//     console.log(num + " is a Prime number");
// } else {
//     console.log(num + " is NOT a Prime number");
// }

// function isPrimeNumber(n) {
//     if (n <= 1) {
//         console.log('for number one')
//         return false
//     }

//     for (let i = 2; i < n; i++) {
//         if (n % i == 0) {   //false
//             return false;

//         }
//     }
//     // console.log('1511 line')
//     return true;

// }
// // isPrimeNumber(11) ? console.log('prime number',) : console.log('not a prime number',)
// console.log(isPrimeNumber(11))

//write a program to check if the year is leap year on not  3

// let year = 2024;
// if ((year % 4 == 0) || (year % 400 == 0) && (year % 100 !== 0)) {
//     console.log('this is leap year')
// } else {
//     console.log('not a leap year')
// }

//write a program to factorial of a number  4

// let num = 5;
// let fact = 1;

// if (num < 0) {
//     console.log("Factorial negative number ka nahi hota");
// } else {
// for (let i = 1; i <= 5; i++) {
//     fact = fact * i;
//     console.log('fact is', fact)
// }
// console.log("Factorial of " + num + " is " + fact);
// }

//                                      write a program to reverse a number  5

// let num = 12345;
// let reverse = 0;

// while (num > 0) {
//     let digit = num % 10;          // last digit निकाले
//     reverse = reverse * 10 + digit; // reverse बनाए
//     num = Math.floor(num / 10);    // last digit हटाए
// }

// console.log("Reversed number is:", reverse);

//                                   program to check if a number is an armstrong or not 6

// let num = 153;
// let sum = 0;
// let temp = num;

// // number of digits
// let digits = num.toString().length;

// while (temp > 0) {
//     let digit = temp % 10;               // last digit
//     sum += Math.pow(digit, digits);      // power of digit
//     temp = Math.floor(temp / 10);        // remove last digit
// }

// if (sum === num) {
//     console.log(num + " is an Armstrong number");
// } else {
//     console.log(num + " is NOT an Armstrong number");
// }

//check whether a number is a palindrome  7

// let num = 121;
// let temp = num;
// let reverse = 0;

// while (temp > 0) {
//     let digit = temp % 10;           // last digit निकाले
//     reverse = reverse * 10 + digit; // reverse बनाए
//     temp = Math.floor(temp / 10);    // last digit हटाए
// }

// if (reverse === num) {
//     console.log(num + " is a Palindrome number");
// } else {
//     console.log(num + " is NOT a Palindrome number");
// }

// write a js program to find the lcm of two numbers  8

// let a = 22
// let b = 42;

// let max = a > b ? a : b

// while (true) {
//     if (max % a === 0 && max % b === 0) {
//         console.log('LCM IS ', max)
//         break;
//     }
//     max++
// }

//write a program to find the area of a circle  9

// let radius = 7; // circle ka radius
// let area = Math.PI * radius * radius; // area formula

// console.log("Area of circle is:", area.toFixed(2)); // 2 decimal points

//Number triangle pattern 10

// let rows = 5;

// for (let i = 1; i <= rows; i++) {
//     let row = "";

//     for (let j = 1; j <= i; j++) {
//         row += i;
//     }

//     console.log(row);
// }

//  write a program to form pascal triangle using numbers  11

// let rows = 5;
// let triangle = [];

// // Create Pascal triangle values
// for (let i = 0; i < rows; i++) {
//     triangle[i] = [];
//     triangle[i][0] = 1;
//     triangle[i][i] = 1;

//     for (let j = 1; j < i; j++) {
//         triangle[i][j] = triangle[i - 1][j - 1] + triangle[i - 1][j];
//     }
// }

// // Print triangle with spaces for center alignment
// for (let i = 0; i < rows; i++) {
//     let row = " ".repeat(rows - i - 1); // spaces before numbers

//     row += triangle[i].join(" ");      // join numbers with space

//     console.log(row);
// }

// write a program to print the maximum and minimum elements in an array  12

// let arr = [10, 5, 25, 3, 40];

// let max = Math.max(...arr);
// let min = Math.min(...arr);

// console.log("Maximum:", max);
// console.log("Minimum:", min);

//write a program to count the sum of numbers in a string  13

// let str = "ab12cd3e45";
// let sum = 0;
// let temp = "";

// for (let i = 0; i < str.length; i++) {
//     if (!isNaN(str[i])) {
//         temp += str[i]; // number ko jodte jao
//     } else {
//         sum += Number(temp);
//         temp = "";
//     }
// }

// // last number ke liye
// sum += Number(temp);

// console.log("Sum of numbers:", sum);

//write a program in js to reverse a string using recursion 14

// function reverseString(str) {

//     if (str === "") {
//         return "";
//     }
//     return reverseString(str.slice(1)) + str[0];
// }
// // console.log(reverseString())

// console.log("Reversed string:", reverseString('abc'));

// find the maximum and minimum of two numbers without using any loop or condition in js  15

// let a = 10;
// let b = 25;

// let max = Math.max(a, b);
// let min = Math.min(a, b);

// console.log("Max:", max);
// console.log("Min:", min);

// let a = 10;
// let b = 25;

// let max = (a + b + Math.abs(a - b)) / 2
// let min = (a + b - Math.abs(a - b)) / 2

// console.log(max)
// console.log(min)

//find the even ann odd number   16

// let num = 77
// if (num % 2 == 0) {
//     console.log('Even')
// } else {
//     console.log('Odd')
// }

//sum of digits     17

// let num = 123
// let sum = 0
// while (num > 0) {
//     sum += num % 10 //123%10=3 12%10=32 1%10=321
//     num = Math.floor(num / 10)  //123/10=12.3  12/10=1.2 1.2/10=0.12
// }

// console.log(sum)

// let a = 33
// let b = 55
// let c = 4444
// let d = 88
// let e = 998
// let f = 4446

// if (a > b && a > c && a > d && a > e && a > f) {
//     console.log(a)
// } else if (b > a && b > c && b > d && b > e && b > f) {
//     console.log(b)
// } else if (c > a && c > b && c > d && c > e && c > f) {
//     console.log(c)
// } else if (d > a && d > b && d > c && d > e && d > f) {
//     console.log(d)
// } else if (e > a && e > b && e > c && e > d && e > f) {
//     console.log(e)
// } else {
//     console.log(f)
// // }

// let num = 9;
// let isPrime = true;

// if (num <= 1) {
//     isPrime = false;
// } else {
//     for (i = 2; i < num; i++) {
//         if (num % i === 0) {
//             isPrime = false
//         }
//     }

// }

// if (isPrime) {
//     console.log(num, 'prime number')
// } else {
//     console.log(num, 'Not a prime number')
// }

// function isPrimeNumber(num) {
//     if (num <= 1) {
//         return false;
//     } else {
//         for (i = 2; i < num; i++) {
//             if (num % i == 0) {
//                 return false;
//             }
//         }
//         return true;
//     }
// }
// isPrimeNumber(12) ? console.log('prime number') : console.log('not a prime number')

// let year = 2024

// if ((year % 4 == 0) && (year % 100 !== 0)) {
//     console.log(year, 'leap year')
// } else {
//     console.log(year, 'Not a leap year')
// }

// let num = 5
// let fact = 1

// if (num > 0) {
//     for (let i = 1; i <= num; i++) {
//         fact = fact * i
//     }
//     console.log(fact)
// }

// function FactorialNumber(num) {
//     let fact = 1
//     if (num > 0) {
//         for (let i = 1; i <= num; i++) {
//             fact = fact * i
//         }
//         return fact;
//     }
// }
// console.log(FactorialNumber(5))

// let num = 12345
// let reverse = 0;

// while (num > 0) {
//     let digit = num % 10;//12345%10=5  1234%10=4  123%10=3  12%10=2 1%10=1
//     reverse = reverse * 10 + digit;//0*10+5=5 5*10+4=54  54*10+3=543 543*10+2=5432 54320+1=54321
//     num = Math.floor(num / 10);//12345/10=1234.5then remove .5 and get 1234/10=123/10=12/1
// }
// console.log(reverse)

// let num = 56789
// reverse = ''
// let str = num.toString()

// if (num > 0) {
//     for (i = str.length-1; i >= 0; i--) {
//         reverse += str[i];
//     }

// }
// console.log(reverse)

// let num = 153
// let sum = 0
// let temp = num;

// let digits = num.toString().length

// while (temp > 0) {
//     let digit = temp % 10  //153%10=3  15%10=5  1%10=1
//     sum += Math.pow(digit, digits) //3,3=27  5,5=125  1,1=1  27+125+1=153
//     temp = Math.floor(temp / 10)  //153/10=15.3 remove decimal and last value =15/10=1.5/10=1
// }

// if (num === sum) {
//     console.log(num, 'armstrong number')
// } else {
//     console.log(num, 'not a armstrong number')
// }

// let num = 3221223;
// let temp = num;
// let reverse = 0

// while (temp > 0) {
//     let digit = temp % 10; //121%10=1  12%10=2    1%10=1
//     reverse = reverse * 10 + digit //0*10+1=1 1*10+2=12  12*10+1  121
//     temp = Math.floor(temp / 10) // 121/10=12.1 12/10=1.2 1.2/10=0.12
// }
// if (reverse == num) {
//     console.log(reverse, 'Palordime number')
// } else {
//     console.log('not a palordime')
// }

// let a = 12
// let b = 22

// let max = a > b ? a : b
// while (true) {
//     if ((max % a == 0) && (max % b == 0)) {//22%12==0&&22%22==0
//         break
//     }
//     max++;
// }
// console.log('LCM IS', max)

// function Practice(a, b) {
//     let max = a > b ? a : b
//     while (true) {
//         if (max % a === 0 && max % b === 0) {
//             // console.log('LCM IS ', max)
//             return max
//         }
//         max++
//     }
// }

// let result = Practice(4, 6);
// result = Practice(result, 8);

// console.log("LCM is", result);

// let radius = 9;
// let area = Math.PI * radius * radius.toFixed(2)
// console.log(area.toFixed(2));

// function Practice(num) {
//     if (num % 2 == 0) {
//         return 'even'
//     } else {
//         return 'odd'
//     }
// }
// console.log(Practice(35))

// let a = 344
// let b = 55

// // const max = Math.max(a, b)
// // const min = Math.min(a, b)

// // console.log(max)
// // console.log(min)

// const max = (a + b + Math.abs(a - b)) / 2
// const min = (a + b - Math.abs(a - b)) / 2
// console.log(max)
// console.log(min)

// let string = 'hello'
// console.log(string.split('').reverse().join())

// let num = 98765
// let string = num.toString()
// console.log('string is ', string)
// let row = ''
// for (i = string.length - 1; i >= 0; i--) {
//     row += string[i]
// }
// console.log(row)

// function reverseString(str) {

//     if (str === "") {
//         return "";
//     }
//     return reverseString(str.slice(1)) + str[0];//hello
// }

// console.log("Reversed string:", reverseString('hello'));

// let array = [33, 55, 22]

// const max = Math.max(...array)
// const min = Math.min(...array)

// console.log(max)
// console.log(min)

// function reverseString(str) {
//     //str = hello;
//     if (str === "") { //false
//         return "";
//     }
//     const v = str.slice(1)

//     return reverseString(v) + str[0]; //hello     // h =ello //e=llo //l =lo //l =o //""=""
// }

// console.log("Reversed string:", reverseString('hello'));

// function reverseString(str) {

//     return str.split('').reverse().join('');
// }
// console.log('deepak'.split(''))

// console.log(['d', 'e', 'e', 'p', 'a', 'k'].reverse().join(''))

// Example usage:;
//console.log(reverseString("rony")); // Output: "olleh"

//console.log('Result-', 'shivam'.slice(1))
// for (let k = 1; k <= j; k++) {
// console.log('j--', j)

// let rows = 5;

// for (let i = 1; i <= rows; i++) {
//     let row = "";
//     for (let j = 1; j <= i; j++) {
//         for (let j = 1; j <= i; j++) {
//         row += i;
//         }
//     }
//     console.log(row);
// }

// let rows = 5;

// for (let i = 1; i <= rows; i++) {
//     let row = "";
//     for (let j = 1; j <= i; j++) {

//         row += j;

//     }
//     console.log(row);
// }                       //TODAY WORK










// function getData() {
//     return new Promise((resolve, reject) => {
//         // setTimeout(() => {
//         //     resolve("Data mil gaya");
//         // }, 1000);
//         if (resolve) {
//             console.log("Data mil gaya")
//         }
//     });
// }

// async function showData() {
//     const result = await getData();
//     console.log(result);
// }

// showData();

// const user = {
//     name: "Roni",
//     address: 'harijnan',
//     city: "Delhi"

// };

// for (let key of user) {
//     console.log(key)
// }

// const arr = [{ name: 'deepanshu', class: 'bca' }];

// arr.forEach((key, index) => {
//     console.log(index, arr[key])
// })







// import React from 'react'

// export default function Practice({ name, age }) {
//     return (
//         <div>
//             Name:{name}
//             Age:{age}
//         </div>
//     )
// }

// <Practice name='Roni' age={30} />

//callback in react

// import { useState } from "react";

// function Parent() {
//     const [message, setMessage] = useState("");

//     const handleMessage = (msg) => {
//         setMessage(msg);
//     };

//     return (
//         <>
//             <Child sendData={handleMessage} />
//             <p>{message}</p>
//         </>
//     );
// }
// export default Parent;

// function Child({ sendData }) {
//     return (
//         <button onClick={() => sendData('hello World')}>
//             Send Data
//         </button>
//     );
// }

//prop drilling

// function Parent() {
//     const handleClick = () => {
//         console.log('prop drilling is continue')
//     }

//     return (
//         <div>
//             <Child onSend={handleClick} />
//         </div>
//     )

// }

// function Child({ onSend }) {
//     return (
//         <div>
//             <MiniChild onSend={onSend} />
//             <button onClick={onSend}>Child</button>

//         </div>
//     )
// }

// function MiniChild({ onSend }) {
//     return (
//         <div>
//             <GrandChild onSend={onSend} />
//             <button onClick={onSend}>MiniChild</button>

//         </div>
//     )
// }

// function GrandChild({ onSend }) {
//     return (
//         <div>
//             <button onClick={onSend}>GrandChild</button>
//         </div>
//     )
// }

// export default Parent;

//callback hell

// setTimeout(() => {
//     console.log("Step 1");

//     setTimeout(() => {
//       console.log("Step 2");

//       setTimeout(() => {
//         console.log("Step 3");

//         setTimeout(() => {
//           console.log("Step 4");
//         }, 1000);

//       }, 1000);

//     }, 1000);

//   }, 1000);



//callback hell solution with promises....


// const task = () => new Promise((resolve) => setTimeout(resolve, 1000))
// task()
//     .then(() => console.log('step 1'))
//     .then(() => console.log('step 2'))
//     .then(() => console.log('step 3'))


//callback hell solution with async await....

// const task = () => new Promise((resolve) => setTimeout(resolve, 1000))

// async function runTasks() {
//     await task()
//     console.log('step 1')
//     await task()

//     console.log('step 2')
//     await task()

//     console.log('step 3')

// }
// runTasks();

// USECONTEXT

// import React from "react";
// import { useContext } from "react";
// const UserContext=React.createContext();

// function Practice() {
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

// export default Practice;

//useReducer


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

//     const [state, dispatch] = useReducer(reducer, { count: 0 })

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

//useCallback

// import React, { useState, useCallback } from "react";

// function Parent() {
//     const [count, setCount] = useState(0);

//     const handleClick = useCallback(() => {
//         console.log("Button clicked");
//     }, []); // no dependency

//     return (
//         <div>
//             value:{count}
//             <button onClick={() => setCount(count + 1)}>Increment</button>
//             <Child onClick={handleClick} />
//         </div>
//     );
// }

// const Child = React.memo(({ onClick }) => {
//     console.log("Child re-rendered");
//     return <button onClick={onClick}>Child Button</button>;
// });

// export default Parent;







//componentDidMount
// import React from 'react';

// class Practice extends React.Component {
//     componentDidMount() {
//         console.log('Mounted...')
//     }
//     render() {
//         return (
//             <h2>Hello world</h2>
//         )
//     }
// }
// export default Practice;

// import React from 'react';
// class Practice extends React.Component {
//     constructor() {
//         super();
//         this.state = {
//             count: 0
//         }
//     }

//     componentDidMount() {
//         console.log('Mounted..')
//         this.timer = setInterval(() => {
//             console.log('running')
//         }, 1000)

//     }
//     componentDidUpdate(prevProps, prevState) {
//         if (prevState.count !== this.state.count) {
//             console.log('component updated', this.state.count)
//         }
//     }
//     componentWillUnmount() {
//         clearInterval(this.timer)
//         // console.log('unMounted..')
//     }

//     render() {
//         return (
//             <div>
//                 <h2>{this.state.count}</h2>
//                 <button onClick={() => this.setState({ count: this.state.count + 1 })}>+</button>
//             </div>
//         )
//     }
// }

// export default Practice;

// import React from 'react';
// class Practice extends React.Component {
//     componentDidMount() {
//         this.timer = setInterval(() => {
//             console.log("Running...");
//         }, 1000);
//     }


//     clearTimer = () => {
//         clearInterval(this.timer)
//         console.log("Timer cleared by button");
//     }

//     componentWillUnmount() {
//         clearInterval(this.clearTimer);
//         console.log("Timer cleared on unmount");
//     }

//     render() {
//         return (
//             <>
//                 <h1>Timer Running</h1>
//                 <button onClick={() => this.clearTimer()}>clear</button>
//             </>

//         )
//     }
// }

// export default Practice;

//check count vowels in string


// function checkVowels(str) {
//     const result = str.match(/[aeiou]/gi)
//     return result ? result.length : 0
// }

// console.log(checkVowels('hello world'))


// function checkVowels(str) {
//     const vowels = "aeiouAEIOU";
//     let count = 0;

//     for (let char of str) {
//         if (vowels.includes(char)) {
//             count++;
//         }
//     }
//     return count;
// }

// console.log(checkVowels('roni'));



// const user = [1, 2, 3, 4, 5, 6, 7, 'saini']
// user.forEach((item, index) => {
//     console.log(item)
// })


// let str = 'saini'
// let vowels = 'aeiouAeiou'
// let count = 0;



// for (let char of str) {
//     if (vowels.includes(char)) {
//         count++
//     }
// }

// console.log('total', count)
// 
// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom';

// export default function Practice() {
//     const [name, setName] = useState('')
//     const [email, setEmail] = useState('')
//     const [password, setPassword] = useState('')
//     const [error, setError] = useState('')
//     const [success, setSuccess] = useState('')

//     const navigate = useNavigate()


//     const handleSubmit = (e) => {
//         e.preventDefault()
//         setError('')
//         if (name == '') {
//             setError('Name is required')
//             return;
//         }

//         if (email == '') {
//             setError('Email is required')
//             return
//         }

//         if (!email.includes('@')) {
//             setError('Email is not valid')
//             return
//         }

//         if (password.length < 6) {
//             setError('password must be six letters')
//             return
//         }
//         // navigate('/Prc', {
//         //     state: {
//         //         name, email, password
//         //     }
//         // })

//         localStorage.setItem("userData", JSON.stringify({ name, email, password }));
//         navigate("/Prc");

//         setSuccess('form submitted successfully')
//     }

//     return (
//         <div>
//             <h2>Registration Form</h2>
//             <form onSubmit={handleSubmit}>
//                 <input
//                     type='text'
//                     placeholder='Name'
//                     onChange={(e) => setName(e.target.value)}
//                     value={name}
//                 ></input>

//                 <input
//                     type='email'
//                     placeholder='email'
//                     onChange={(e) => setEmail(e.target.value)}
//                     value={email}
//                 ></input>
//                 <input
//                     type='password'
//                     placeholder='password'
//                     onChange={(e) => setPassword(e.target.value)}
//                     value={password}
//                 ></input>

//                 <button type='submit'>Submit</button>
//             </form>
//             {error && <p style={{ color: 'red' }}>{error}</p>}
//             {success && <p>{success}</p>}
//         </div>
//     )
// }

// import React from 'react'
// import { NavLink } from 'react-router-dom'

// export default function Practice() {
//     return (
//         <div>
//             <nav className='new'>
//                 <ul>
//                     <li  >
//                         Home
//                     </li>

//                     <li>
//                         <NavLink to='/Prc'>About</NavLink>
//                     </li>

//                     <li>
//                         History
//                     </li>

//                     <li>
//                         pages
//                     </li>

//                     <li>
//                         success
//                     </li>
//                 </ul>
//             </nav>
//         </div >
//     )
// }


// const array = [1, 2, 2, 3, 4, 4]
// const removeDuplicate = [...new Set(array)]
// console.log(removeDuplicate)

// const removeDuplicates = array.filter((item, index) => array.indexOf(item) === index)
// console.log(removeDuplicates)


// const array = [1, 2, 3, 4, 5]
// const reverse = [];
// for (let i = array.length - 1; i >= 0; i--) {
//     reverse.push(array[i])
// }

// console.log(reverse)







// import React, { useState } from 'react'

// export default function Practice() {
//     const [course, setCourse] = useState('')

//     const courses = ['html', 'css', 'js', 'Reactjs']

//     const handleChange = (e) => {
//         setCourse(e.target.value)
//     }
//     return (
//         <div>
//             <h1>selected course:{course}</h1>
//             <select value={course} onChange={handleChange}>
//                 <option value=''>select course</option>
//                 {courses.map((item, index) => (
//                     <option key={index} value={item}>{item}</option>
//                 ))}


//             </select>
//         </div >
//     )
// }
// import React from 'react'
// class Practice extends React.Component {
//     state = { show: true };

//     render() {
//         return (
//             <div>
//                 <button onClick={() => this.setState({ show: false })}>
//                     Remove Component
//                 </button>

//                 {this.state.show && <Practice />}
//             </div>
//         );
//     }
// }



// class Practice extends React.Component {
//     state = { count: 0 };

//     componentDidMount() {
//         console.log("Mounted");
//     }

//     componentDidUpdate(prevProps, prevState) {
//         if (prevState.count !== this.state.count) {
//             console.log("Updated");
//         }
//     }

//     componentWillUnmount() {
//         console.log("Unmounted");
//     }

//     render() {
//         return (
//             <button onClick={() => this.setState({ count: this.state.count + 1 })}>
//                 Count: {this.state.count}
//             </button>
//         );
//     }
// }

// export default Practice;



// import React, { useState, useCallback } from "react";

// function Parent() {
//     const [count, setCount] = useState(0);

//     const handleClick = useCallback(() => {
//         console.log("Button clicked");
//     }, []); // no dependency

//     return (
//         <div>
//             value:{count}
//             <button onClick={() => setCount(count + 1)}>Increment</button>
//             <Child onClick={handleClick} />
//         </div>
//     );
// }

// const Child = React.memo(({ onClick }) => {
//     console.log("Child re-rendered");
//     return <button onClick={onClick}>Child Button</button>;
// });

// export default Parent;


// function Practice(item) {
//     let num = []
//     let str = []
//     let symbol = []


//     arr.forEach((item) => {
//         if (typeof item == 'string') {
//             str.push(item)
//         } else if (typeof item == 'number') {
//             num.push(item)
//         } else {
//             symbol.push(item)
//         }
//     })
//     return { num, str, symbol }
// }

// let arr = ['saini', 'roni', 1, 2, '@', 7]
// let result = Practice(arr)
// console.log(result.str, result.num, result.symbol)


// console.log('1' - 2 + 3)


import React, { useState } from 'react';

const RegistrationForm = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    console.log('succesfully done git project')

    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);


    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }


    const validateForm = (data) => {
        let errors = {};


        if (!data.username.trim()) {
            errors.username = 'Username is required';
        } else if (data.username.length < 4 || data.username.length > 24) {
            errors.username = 'Username must be between 4 and 24 characters';
        }


        if (!data.email.trim()) {
            errors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(data.email)) {
            errors.email = 'Email address is invalid';
        }


        if (data.password == '') {
            errors.password = 'Password is required';
        } else if (data.password.length < 8) {
            errors.password = 'Password must be 8 characters or more';
        }


        if (!data.confirmPassword) {
            errors.confirmPassword = 'Confirm password is required';
        } else if (data.confirmPassword !== data.password) {
            errors.confirmPassword = 'Passwords do not match';
        }

        return errors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const validationErrors = validateForm(formData);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            // Form is valid, handle submission logic (e.g., API call)
            console.log('Form data submitted successfully:', formData);
            setIsSubmitted(true);
            // You can store data in local storage or send to a server here
        } else {
            setIsSubmitted(false);
        }

    };

    return (
        <div style={{ maxWidth: '400px', margin: 'auto', padding: '20px' }}>
            <h2>Registration Form</h2>
            {isSubmitted && <div style={{ color: 'green', marginBottom: '10px' }}>Registration successful!</div>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Username:</label>
                    <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                    />
                    {errors.username && <p style={{ color: 'red' }}>{errors.username}</p>}
                </div>
                <div>
                    <label>Email:</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
                </div>
                <div>
                    <label>Password:</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                    />
                    {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}
                </div>
                <div>
                    <label>Confirm Password:</label>
                    <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                    />
                    {errors.confirmPassword && <p style={{ color: 'red' }}>{errors.confirmPassword}</p>}
                </div>
                <button type="submit">Register</button>
            </form>
        </div>
    );
};

export default RegistrationForm;

