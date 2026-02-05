import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Posts() {
  const [posts, setPosts] = useState([]);

  const navigate = useNavigate();

  const getPost = () => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((response) => {
        console.log(response.data);
        setPosts(response.data);
      });
    }

    // getPost()
    useEffect(() => {
      getPost()     
    }, []);

    
  const handleClick = (id) => {
    navigate(`/Detail/${id}`);
  };

  return (
    <div className="Post">
      <table className="my-table">
        <thead>
          <tr>
            <th className="id-col">ID</th>
            <th className="title-col">Title</th>
            <th className="body-col">Body</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr onClick={() => handleClick(post.id)}>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{post.body}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Posts;




















 // const axiosInstance=axios.create({baseURL:'https://jsonplaceholder.typicode.com'})
      //  axiosInstance.interceptors.response.use(
      //   (response)=>{
      //     console.log('request received:',response);
      //     return response;
      //   },
      //   (error)=>Promise.reject(error)
      //  )