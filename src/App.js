import React from "react";
import "./index.css";
import { BrowserRouter, Route } from "react-router-dom";
import { Routes } from "react-router";
import Table from "./Component/Table";
import Login from "./Component/Login";
import Received from "./Component/Received";
import Registration from "./Component/Registration";
import RegisterData from "./Component/RegisterData";
import Table2 from "./Component/Table2";
import Prc from "./Component/Prc";
//with defalut
//import Calculator from "./Component/Calculator";
//without default
import { Calculator } from "./Component/Calculator";
import Todo from "./Component/Todo";
import Switch from "./Component/Switch";
import TableOne from "./Component/TableOne";
import Form from "./Component/Form";
import Layout from "./Component/Layout";
import Api from "./Component/Api.js";
import Class from "./Component/Class";
import List from "./Component/List";
import ClassA from "./Component/ClassA";
import ClassB from "./Component/ClassB";
import ListView from "./Component/ListView";
import Header from "./assets/Header";
import Strings from "./assets/Strings";
import HomePage from "./Component/HomePage";
import Input from "./Component/Input";
import Design from "./Component/Design";
import FacebookLogin from "./Component/FacebookLogin.js";
import FacebookSignUp from "./Component/FacebookSignUp.js";
import FbFindAccount from "./Component/FbFindAccount.js";
import FbHomePage from "./Component/FbHomePage.js";
import Stories from "./Component/Stories.js";
import Post from "./Component/Post.js";
import SideBar from "./Component/SideBar.js";
import RightSide from "./Component/RightSide.js";
import VideoContent from "./Component/VideoContent.js";
import HomeContent from "./Component/HomeContent.js";
import Difference from "./Component/Difference.js";
import Detail from "./Component/Detail.js";
import Posts from "./Component/Posts.js";
import Comment from "./Component/Comment.js";
import Clock from "./Component/Clock.js";
// import HomePage from "./pages/HomePage.js";
import Dom from "./Component/Dom.js";
import Hoisting from "./Component/Hoisting.js";
import Dashboard from "./Component/Dashboard.js";
import Signup from "./Component/Signup.js";
// import { Navigate } from "react-router";
import Splash from "./Component/Splash.js";
import ECHomePage from "./Component/ECHomePage.js";
import Cart from "./Component/Cart.js";
import Practice from "./Component/Practice.js";
import QuizApp from "./Component/QuizApp";
import Star from "./Component/Star";
import CityPage from "./Component/CityPage";
// import { FETCH_USERS } from "./actions";
import UserList from "./UserList";
import apicall from "./toolKit/apicall";
import counterSlice from "./toolKit/counterSlice";
import Counter from "./toolKit/Counter";
import store from "./store";



// import { useDispatch } from "react-redux";
// import Controlled from "./Component/Controlled";

// import Type from './Component/Type';
// import Test from "./Component/Test.tsx";

// import MyJourney from "./Component/Test.tsx";
// const UserContext = React.createContext();


export const USER = "rememberedUser";
function App() {
  return (

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Practice />} />
        <Route path="/Clock" element={<Clock />} />
        <Route path="/Calculator" element={<Calculator />} />

        <Route path="/EcHomePage" element={<ECHomePage />} />

        <Route path="/Todo" element={<Todo />} />

        <Route path="/EcHomePage" element={<ECHomePage />} />

        <Route path="/Prc" element={<Prc />} />



        <Route path="/UserList" element={<UserList />} />


        <Route path='/counterSlice' elememt={<counterSlice />} />
        <Route path='/store' elememt={<store />} />
        <Route path='/Counter' elememt={<Counter />} />
        <Route path='/apicall' elememt={<apicall />} />

        <Route path="/star" elememt={<Star />} />
        <Route path="/FacebookLogin " element={<FacebookLogin />} />
        <Route path="/FbHomePage" element={<FbHomePage />} />
        <Route path="/TableOne" element={<TableOne />} />
        <Route path="/Table2" element={<Table2 />} />
        {/* <Route path='/' element={<Test />} /> */}

        {/* <Route path="/MyJo  urney" element={<MyJourney />} /> */}
        <Route path="/Class" element={<Class />} />
        {/* <Route path="/Controlled" element={<Controlled />} /> */}
        <Route path="/Api" element={<Api />} />

        <Route path="/Dom" element={<Dom />} />
        <Route path="/Switch" element={<Switch />} />
        <Route path="/HomePage/" element={<HomePage />} />
        <Route path="/FacebookLogin" element={<FacebookLogin />} />
        <Route path="/Hoisting" element={<Hoisting />} />
        <Route path="/Registration" element={<Registration />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Form" element={<Form />} />
        <Route path="/Layout" element={<Layout />} />
        <Route path="/Login" element={<Login />} />


        <Route path="/VideoContent" element={<VideoContent />} />
        <Route path="/Stories" element={<Stories />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/Detail/:id" element={<Detail />} />
        <Route path="/post" element={<Post />} />
        <Route path="/QuizApp" element={<QuizApp />} />
        <Route path="/CityPage/:cityName" element={<CityPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/FacebookSignUp" element={<FacebookSignUp />} />
        <Route path="/FbHomePage" element={<FbHomePage />} />
        <Route path="/VideoContent" element={<VideoContent />} />
        <Route path="/HomeContent" element={<HomeContent />} />
        <Route path="/SideBar" element={<SideBar />} />
        <Route path="/RightSide" element={<RightSide />} />
        <Route path="/Design" element={<Design />} />
        <Route path="/Splash" element={<Splash />} />
        <Route path="/Comment" element={<Comment />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/Strings" element={<Strings />} />
        <Route path="/Difference" element={<Difference />} />

        <Route path="/FindAccount" element={<FbFindAccount />} />

        <Route path="/Table" element={<Table />} />
        {/* <Route path="/test" element={<Test />} /> */}

        <Route path="/Signup" element={<Signup />} />

        {/* <Route path="/HomePage" element={<HomePage />} /> */}
        <Route path="/Input" element={<Input />} />
        <Route path="/ClassA" element={<ClassA />} />
        <Route path="/Header" element={<Header />} />
        <Route path="/ListView" element={<ListView />} />
        <Route path="/ClassB" element={<ClassB />} />
        <Route path="/List" element={<List />} />
        <Route path="/Received" element={<Received />} />
        <Route path="/RegisterData" element={<RegisterData />} />
      </Routes>
    </BrowserRouter >
  );
}
export default App;

// import React, { useEffect, useState } from "react";
// import Login from "./Component/Login.js";
// import Dashboard from "./Component/Dashboard.js";
// import { BrowserRouter,Route } from "react-router-dom";
// import { Routes } from "react-router-dom";
// export const USER = "remember";
// function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   useEffect(() => {
//     const rememberedUser = JSON.parse(localStorage.getItem('rememberedUser'));
//     console.log({ rememberedUser });
//     if (rememberedUser) {
//       // setIsLoggedIn(true);
//     }
//   }, []);

//   return (
//     <BrowserRouter>
//     <Routes>
//       <Route path='/' element={<login />}/>
//       <Route path='/Dashboard' element={<Dashboard />}/>
//     <div>
//        {isLoggedIn ? (
//         <Dashboard setIsLoggedIn={setIsLoggedIn} />
//       ) : (
//         <Login setIsLoggedIn={setIsLoggedIn} />
//       )}
//     </div>
//     </Routes>
//      </BrowserRouter>
//   );
// }
// export default App;

// import { useEffect} from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchAllRequest } from "./actions";

// function App() {

//     const dispatch = useDispatch()
//     const { users, posts, comments, loading, error} = useSelector(state => state)
//     useEffect(() => {
//         dispatch(fetchAllRequest())
//     }, [])

//      if (loading) return <p>loading Api...</p>
//      if (error) return <p>Error:{error}</p>

//     return (
//         <div>
//             <h1>User List from Api</h1>
//             <ul>
//                 {users.map(u => <li key={u.id}>{u.id}-{u.name}</li>)}
//             </ul>
//             <br />

//             <h2>Posts List from Api</h2>

//             <ul>
//                 {posts.map(p => <li key={p.id}>{p.id}-{p.title}</li>)}
//             </ul>

//             <br />
//             <h2>Comments List from Api</h2>
//             <ul>
//                 {comments.map(c => <li key={c.id}>{c.id}-{c.name}</li>)}
//             </ul>

//         </div>
//     );
// }
// export default App;
