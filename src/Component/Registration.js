import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
function Registration() {

  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");
  const [age, setAge] = useState("");
  const [description, setDescription] = useState("");

  <input
    type='number'
    placeholder="Age"
    value={age}
    onChange={(e) => setAge(e.target.value)}
  >
  </input>

  console.log({ username, email, password, name, gender, age, description })
  const getPost = async () => {
    // const url = "https://jsonplaceholder.typicode.com/posts";
    await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        'username': username,
        'email': email,
        'password': password,
        'name': name,
        'gender': gender,
        'age': age,
        'description': description,
      })
    })
      .then((resp) => resp.json())
      .then((response) => {
        // setPosts(response);
        console.log("post data is-", response);
      });
  };




  return (
    <div className=" Register-container">
      <div>
        <h1>Registration Form</h1>
      </div>
      <hr></hr>
      <div>
        <input
          className="inputfirstname"
          onChange={(e) => setUserName(e.target.value)}
          value={username}
          type="text"
          placeholder="username"
        ></input>
      </div>

      <div>
        <input
          required
          className="inputlastname"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          type='text'
          // type="email"
          placeholder="email"
        ></input>
      </div>

      <div>
        <input
          className="inputEmail"
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          type="password"
          placeholder="password"
        ></input>
      </div>

      <div>
        <input
          className="inputRollno"
          onChange={(e) => setName(e.target.value)}
          value={name}
          type="text"
          placeholder="name"
        ></input>
      </div>

      {/* 
        <div>
        <input
          className="inputDob"
          type='text'
          value={inputValue5}
          onChange={(e) => setInputValue5(e.target.value)}
          placeholder="  gender"
        ></input>
      </div>   */}

      <div>
        <select
          className="inputCourse"
          onChange={(e) => setGender(e.target.value)}
          value={gender}
        >
          <option>Gender</option>
          <option>Male</option>
          <option>female</option>
          <option>other</option>
        </select>
      </div>

      <div>
        <input
          className="inputMobileno"
          maxLength='10'
          onChange={(e) => setAge(e.target.value)}
          value={age}
          type="text"
          placeholder="age"
        ></input>
      </div>

      <div>
        <input
          className="inputMobileno"
          maxLength='10'
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          type="text"
          placeholder="description"
        ></input>
      </div>

      {/* <div>
        <select
          className="inputCourse"
          onChange={(e) => setInputValue7(e.target.value)}
          value={inputValue7}
         >

          <option>Select your Course</option>
          <option>B.a</option>
           <option>B.sc</option>
           <option>B.com</option>
         </select>
       </div>  */}

      <div>
        <button className="ButtonSubmit" onClick={getPost}>Submit</button>
      </div>
    </div>
  );

}

export default Registration;

//const myimage = {require('./images/image1.jpg')}

// const navigate = useNavigate();
// const handleSubmit = () => {
//   navigate('/table',{state:[{Name:'roni',Email:'ronysaini339@gmail.com',Age:22}

//     ,{Name:'deepanshu',Email:'ronysaini339@gmail.com',Age:23}
//     ,{Name:'deepanshu',Email:'ronysaini339@gmail.com',Age:23}
//     ,{Name:'deepanshu',Email:'ronysaini339@gmail.com',Age:23}
//     ,{Name:'deepanshu',Email:'ronysaini339@gmail.com',Age:23}
//     ,{Name:'deepanshu',Email:'ronysaini339@gmail.com',Age:23}
//     ,{Name:'deepanshu',Email:'ronysaini339@gmail.com',Age:23}

//   ]})
// }
// <li onClick={() => handleClick(post.id, post.title)}>
//   {/* <span>ID:</span>{post.id}-<span>Title: </span>{post.title} */}
//   <span className="id">{post.id}</span>
//   <span className="title">{post.title}</span>
// </li>


