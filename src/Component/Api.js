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

import React, { useEffect, useState } from "react";

const Get = () => {


    const [user, setUser] = useState([]);
    const [post, setPost] = useState([]);

    const [error, setError] = useState(null);

    const outer = () => {
        // return new Promise((resolve, reject) => {
        //   // Simulate an asynchronous operation (e.g., fetching data, timeout)

        // });
        var x = 1
        const inner = () => {
            console.log(x)
        }
        inner()
    };
    console.log(outer())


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
        } catch (error) {
            setError("error message");
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (!user) {
        return <div>Loading...</div>;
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



    return (
        <div>
            <h1>Post Data</h1>
            <ul>
                {post.map((post) => (
                    <li>{post.body}</li>
                ))}
            </ul>

            <h1>User Data</h1>

            <ul>
                {user.map((user) => (
                    <li>
                        {user.name}-{user.email}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Get;

// import React, { useEffect, useState } from 'react';

// const Get = () => {
//     const [data, setData] = useState(null);
//     const [error, setError] = useState(null);

//  useEffect(() => {

//     const users = "https://jsonplaceholder.typicode.com/users";
//     const posts = "https://jsonplaceholder.typicode.com/posts";

//     Promise.all([
//       fetch(users).then((res) => res.json()),
//       fetch(posts).then((res) => res.json()),
//     ])

//      .then(([ userData,postData]) => {
//          setData({ userData,postData});
//         })

//         .catch((error) => {
//             setError(error)
//         })

// }, [])

// if (error) {
//     return <div>{error}</div>;
// }

// if (!data) {
//     return <div>Loading...</div>;
// }

//     return (
//         <div>

//             <h1>Users</h1>

//             <ul>
//                 {data.users.map((user) => (
//                     <li>{user.name}-{user.email}</li>
//                 ))}
//             </ul>

//             <h1>Posts</h1>

//         <ul>
//               {data.posts.map((post) => (
//                 <li>{post.id}-{post.title}-{post.body}</li>
//                ))}
//          </ul>

//         </div>
//     );
// };
// export default Get;

// import React, { useState, useEffect } from "react";
// const FetchData = () => {
//   const [data1, setData1] = useState([]);
//   const [data2, setData2] = useState([]);
//   const [data3, setData3] = useState([]);

//   useEffect(() => {
//     // setTimeout(()=>{
//      fetch("https://jsonplaceholder.typicode.com/users")
//       .then((res) => res.json())
//       .then((result) => {
//         setData1(result);
//         // setLoad(true);
//         console.log(" api1 data is -", result);
//       });
//     // },3000)
//   }, []);

//   useEffect(() => {
//     // alert('Effect')
//     //  if(load===true){
//     if (data1.length > 0 && data2.length === 0) {
//       fetch("https://jsonplaceholder.typicode.com/posts")
//         .then((res) => res.json())
//         .then((result) => {
//           setData2(result);
//           console.log(" api2 data is -", result);
//         });
//     }

//     if (data2.length > 0 ) {
//       fetch("https://jsonplaceholder.typicode.com/comments")
//         .then((res) => res.json())
//         .then((result) => {
//           setData3(result);
//           console.log(" api3 data is -", result);
//         });
//     }
//   }, [data1, data2]);

//   // useEffect(() => {
//   //   // alert('Effect')
//   //   //  if(load===true){
//   //   if(data1.length>0){
//   //     fetch("https://jsonplaceholder.typicode.com/comments")
//   //     .then((res) => res.json())
//   //     .then((result) => {
//   //       setData2(result);
//   //       console.log(' api3 data is -',result)
//   //     });
//   //   }
//   //   // }

//   // }, [data1]);

//   return (
//     <div>
//       <h1>Api data1</h1>
//       <ul>
//         {data1.map((user) => (
//           <li>{user.name}</li>
//         ))}
//       </ul>

//       {/* <button onClick={()=>setLoad(true)}>Second</button>  */}

//       <>
//         <h1>Api Data2</h1>
//         <ul>
//           {data2.map((user) => (
//             <li>{user.title}</li>
//           ))}
//         </ul>
//       </>

//        <>
//         <h1>Api Data3</h1>
//         <ul>
//           {data3.map((user) => (
//             <li>{user.name}</li>
//           ))}
//         </ul>
//       </>
//     </div>
//   );
// };

// export default FetchData;

// import React, { useState } from "react";
// function Get() {

//   const [data, setData] = useState('');
//   const PostData = async() => {
//   await  fetch("https://jsonplaceholder.typicode.com/posts", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         title: "React developer",
//         body: "I am learning Fetch Post request",
//         UserId: 1,
//       }),
//     })
//       .then((resp) => resp.json())
//       .then((response) => setData(response))
//         .catch((error) => console.error("Error:", error));
//   };

//   return (
//     <div>
//       <h1>Post Method</h1>
//       <button onClick={PostData}>Send request</button>
//        console.log(postData)
//       {/* {data && (
//         <div>
//           <h2>Response: </h2>
//           <pre>{JSON.stringify(data)}</pre>
//         </div>
//       )} */}
//     </div>
//   );
// }
// export default Get();

// import React, { useState } from 'react';
// import axios from 'axios';

// const InputForm = () => {
//   const [inputValue, setInputValue] = useState('');

//   const handleInputChange = (e) => {
//     setInputValue(e.target.value);
//   };

//   // const handleSubmit = async (e) => {
//   //   e.preventDefault();
//   // const url='https://jsonplaceholder.typicode.com/posts';
//   //      await fetch(url, {
//   //       method: 'POST',
//   //       headers: {
//   //         'Content-Type': 'application/json',
//   //       },
//   //       body: JSON.stringify({ inputValue }),
//   //     }).then((resp)=>console.log('resp--',resp))

//   //     //  const result=response.json()
//   //     //  console.log({result})
//   //      //setInputValue(result)
//   // };

//   const handleSubmit=(e)=>{
//     e.preventDefault();
//     axios.post('https://jsonplaceholder.typicode.com/posts',{
//     input:inputValue
//   })
//   .then(response=>{
//     setInputValue(response.data)
//     console.log(response.data)
//   })
// }
//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           value={inputValue}
//           onChange={handleInputChange}
//           placeholder="Enter Name..."
//         />
//         <button type="submit">Submit</button>
//       </form>

//     </div>
//   );
// };

// export default InputForm;

// import React, { useState } from 'react';

// const PostRequestExample = () => {
//     const [name, setName] = useState('');
//     const [email, setEmail] = useState('');

//     const handleSubmit = async (event) => {
//         // event.preventDefault();

//         // const data = { name, email };

//             const response = await fetch('https://example.com/api/data', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//             },
//             body: JSON.stringify({ name, email }),
//         });

//         const responseData = await response.json();

//     };

//     return (
//         <div>
//             <h1>Send Data via POST</h1>
//             <form onSubmit={handleSubmit}>
//                 <label>
//                     Name:
//                     <input
//                         type="text"
//                         value={name}
//                         onChange={(e) => setName(e.target.value)}
//                         required
//                     />
//                 </label>
//                 <br />
//                 <label>
//                     Email:
//                     <input
//                         type="email"
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                         required
//                     />
//                 </label>
//                 <br />
//                 <button type="submit">Submit</button>
//             </form>
//             <div>
//             </div>
//         </div>
//     );
// };

// export default PostRequestExample;

// import React,{useState, useEffect } from "react";
// import { data } from "react-router-dom";
// function Get(){
//   const[count,setCount]=useState(0)
//   const onClick=()=>{
//     setCount(count+1)
//    }
//    useEffect(()=>{
//     console.log('Count is-',count)
//    })

//   // useEffect(()=>{
//   //   alert('sssss')
//   // })

//   return(
//     <div>
//       count:{count}<br/>
//     <button onClick={onClick}>increment</button>
//     </div>
//   )
// }
// export default Get;

// import React, { useEffect,useState } from 'react'

// export default function Get() {
//     const[data,setData]=useState([])

//     useEffect(()=>{
//     const update=async()=>{
//         const response = await fetch('https://jsonplaceholder.typicode.com/comments')
//         const data= await response.json()
//         setData(data);
//     }
//     update();
//     },[])

//      useEffect(()=>{
//  const fetch1=async()=>{
//    const response=await fetch('https://jsonplaceholder.typicode.com/comments')
//    const data=await response.json()
//   setData(data);
//  }
// fetch1();
// },[])

//   return (
//     <div>
//       {data.map((comment)=>(
//        <li>{comment.name}</li>
//        ))}
//     </div>
//   )
// }
