// const num:number=10;
// console.log(num)

//  const name:string='roni'
//  console.log(name)

//  let numbers:number[]=[1,2,3]
//  console.log(numbers)

//  let colors:string[]=['dd','fff']
//  console.log(colors)

// type Car={
//     brand:string
//     model:number
// }

// const mycar:Car={brand:'rrr',model:2020}
// console.log(mycar)

// import { useState } from "react";

// function Type() {
//   const [email, setEmail] = useState<string>("");
//   const [password, setPassword] = useState<string>("");

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     console.log("Login Data:", { email, password });
//   };

//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="email"
//           placeholder="Enter email..."
//           value={email}
//           onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
//             setEmail(e.target.value)
//           }
//           required
//         />

//         <br />

//         <input
//           type="password"
//           placeholder="Enter password..."
//           value={password}
//           onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
//             setPassword(e.target.value)
//           }
//           required
//         />

//         <br />

//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// }

// export default Type;

// import { useState, useEffect } from "react";

// type Post = {
//   id: number;
//   title: string;
//   body: string;
// };

// function Type() {
//   const [posts, setPosts] = useState<Post[]>([]);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/posts")
//       .then((res) => res.json())
//       .then((data: Post[]) => setPosts(data))
//       .catch((err) => console.log(err));
//   }, []);

//   return (
//     <>
//       <h1>Posts</h1>

//       {posts.slice(0, 5).map((post) => (
//         <div key={post.id}>
//           <h3>{post.title}</h3>
//           <p>{post.body}</p>
//           <hr />
//         </div>
//       ))}
//     </>
//   );
// }

// export default Type;
