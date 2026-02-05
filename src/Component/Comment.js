import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
function Comment() {
  const { id } = useParams();
  const [comments, setComments] = useState([]);

  useEffect(() => {
    // const url = `https://jsonplaceholder.typicode.com/comments?postId=${id}`;
     const url='https://jsonplaceholder.typicode.com/posts/1/comments'
     axios.get(`https://jsonplaceholder.typicode.com/comments?postId=${id}`)
     .then(res=>{
        setComments(res.data)
     })
  
  }, [id]);


  return (
    <div>
      {comments.map((comment) => (
        <button className="btn-size">
          
          <div>
            <p>
              <strong> Name: </strong>
              {comment.name}
            </p>
            
            <p>
              <strong> Email: </strong>
              {comment.email}
            </p>

            <p>
              <strong> Body: </strong>
              {comment.body}
            </p>
          </div>
        </button>
      ))}
    </div>
  );
}
export default Comment;
  //     fetch(url, {
//       method: "GET",
//     })
//       .then((resp) => resp.json())
//       .then((response) => {
//         setComments(response);
//         console.log("comment Detail  is-", response);
    //   });