 import React, { useEffect, useState } from "react";
 import axios from "axios";
 import { useParams, useNavigate } from "react-router-dom";
 function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState("");

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((response) => {
        setPost(response.data);
      });
  }, []);

  const handleNavigateToComments = () => {
    navigate(`/Comment/${id}`);
  };

  return (
    <div className="click">
      <p>
        <strong onClick={handleNavigateToComments}> ID: </strong>
        {post.id}
      </p>

      <p>
        <strong>Title: </strong>
        {post.title}
      </p>

      <p>
        <strong>Body: </strong>
        {post.body}
      </p>
      {/* <button onClick={handleNavigateToComments}> comments</button> */}
    </div>
  );
}
export default Detail;




